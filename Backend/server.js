// ===== Imports =====
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs").promises;
require("dotenv").config();
const campaignRoutes = require("./routes/campaignRoutes");
const Contact = require("./models/Contact");

// ===== App Setup =====
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/campaigns", campaignRoutes);

// ===== Multer (for profile image upload) =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===== MongoDB Connection =====
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/* =======================================================================
   USER (DONOR) MODEL & ROUTES
======================================================================= */
const userSchema = new mongoose.Schema({
  username: String,
  phone: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bio: { type: String, default: "" },
  imageUrl: { type: String, default: "" },
  address_street: { type: String, default: "" },
  address_cityzip: { type: String, default: "" },
});
const User = mongoose.models.User || mongoose.model("User", userSchema);

// 📌 Register Donor
app.post("/register", async (req, res) => {
  try {
    const { username, phone, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ error: "User already exists" });

    const newUser = new User({ username, phone, email, password });
    await newUser.save();
    res.json({ message: "✅ Registration successful", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Handle contact form submission
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res
      .status(201)
      .json({ message: "✅ Message received. Thank you for contacting us!" });
  } catch (err) {
    console.error("❌ Error saving contact message:", err);
    res
      .status(500)
      .json({ error: "Something went wrong. Please try again later." });
  }
});

// 📌 Login Donor
app.post("/login-donor", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user)
      return res.status(401).json({ error: "Invalid email or password" });
    res.json({ message: "✅ Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Get Donor by ID
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Update Donor profile
app.put("/users/:id", upload.single("image"), async (req, res) => {
  try {
    const {
      username,
      email,
      bio,
      phone,
      address_street,
      address_cityzip,
      imageUrl,
    } = req.body;

    const userToUpdate = await User.findById(req.params.id);
    if (!userToUpdate)
      return res.status(404).json({ error: "User not found" });

    const updateData = {
      username,
      email,
      bio,
      phone,
      address_street,
      address_cityzip,
    };
    let oldImagePath = userToUpdate.imageUrl;
    let imageRemoved = false;

    if (imageUrl === "") {
      if (oldImagePath) imageRemoved = true;
      updateData.imageUrl = "";
    } else if (imageUrl !== undefined) {
      updateData.imageUrl = imageUrl;
    }

    if (req.file) {
      oldImagePath = userToUpdate.imageUrl;
      imageRemoved = true;
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    if (imageRemoved && oldImagePath && oldImagePath.startsWith("/uploads/")) {
      try {
        const absolutePath = path.join(
          __dirname,
          oldImagePath.replace(/^\//, "")
        );
        await fs.unlink(absolutePath);
        console.log(`🗑️ Deleted old image: ${absolutePath}`);
      } catch (error) {
        if (error.code !== "ENOENT")
          console.error("Error deleting old file:", error);
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    console.error("User update failed:", err);
    res.status(500).json({ error: err.message });
  }
});

/* =======================================================================
   NGO MODEL & ROUTES
======================================================================= */
const ngoSchema = new mongoose.Schema(
  {
    orgName: { type: String, required: true },
    regNumber: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    imageUrl: { type: String },
  },
  { collection: "ngouser" }
);

const NGO = mongoose.model("NGO", ngoSchema);

// 📌 Register NGO
app.post("/ngoregister", async (req, res) => {
  const { orgName, regNumber, email, username, password, address, phone } =
    req.body;
  try {
    const existing = await NGO.findOne({
      $or: [{ username }, { email }, { regNumber }],
    });
    if (existing) {
      return res
        .status(400)
        .json({ error: "Username, email, or registration number already exists" });
    }

    const newNGO = new NGO({
      orgName,
      regNumber,
      email,
      username,
      password,
      address,
      phone,
    });
    await newNGO.save();

    res.json({
      message: "✅ NGO registered successfully",
      ngo: { id: newNGO._id, username: newNGO.username, orgName: newNGO.orgName },
    });
  } catch (err) {
    console.error("Error registering NGO:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// 📌 Login NGO
app.post("/login-ngo", async (req, res) => {
  const { username, password } = req.body;
  try {
    const ngo = await NGO.findOne({ username });
    if (!ngo) return res.status(400).json({ error: "NGO not found" });
    if (ngo.password !== password)
      return res.status(400).json({ error: "Invalid password" });

    res.json({
      ngo: {
        id: ngo._id,
        username: ngo.username,
        orgName: ngo.orgName,
        email: ngo.email,
        phone: ngo.phone,
        address: ngo.address,
        regNumber: ngo.regNumber,
        imageUrl: ngo.imageUrl || null,
      },
    });
  } catch (err) {
    console.error("Error during NGO login:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// 📌 Get NGO by ID
app.get("/api/ngos/:id", async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id).select("-password");
    if (!ngo) return res.status(404).json({ error: "NGO not found" });
    res.json(ngo);
  } catch (err) {
    console.error("Error fetching NGO profile:", err);
    res.status(500).json({ error: "Server error" });
  }
});

//  Update NGO Profile
app.put("/api/ngos/:id", async (req, res) => {
  try {
    const updatedNgo = await NGO.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedNgo) return res.status(404).json({ error: "NGO not found" });
    res.json({ message: "✅ NGO profile updated", ngo: updatedNgo });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

/* =======================================================================
   CAMPAIGN & DONATION ROUTES
======================================================================= */
const Campaign = require("./models/NgoCampaign");
const Donation = require("./models/NgoDonation");

//  Get all campaigns
app.get("/api/campaigns", async (req, res) => {
  try {
    const campaigns = await Campaign.find()
      .populate("ngoId", "orgName")
      .sort({ createdAt: 1 })
      .lean();
    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Create campaign
app.post("/api/campaigns", async (req, res) => {
  try {
    const newCampaign = new Campaign(req.body);
    await newCampaign.save();
    res.json(newCampaign);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Create donation
app.post("/api/donations", async (req, res) => {
  try {
    const {
      donorId,
      campaignId,
      donorName,
      donorEmail,
      donorPhone,
      donorAddress,
      donationType,
      amount,
      paymentMethod,
      transactionId,
      details,
      message,
      isAnonymous,
    } = req.body;

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) return res.status(404).json({ error: "Campaign not found" });

    const newDonation = new Donation({
      donorId,
      campaignId,
      ngoId: campaign.ngoId,
      donorName,
      donorEmail,
      donorPhone,
      donorAddress,
      donationType,
      amount,
      paymentMethod,
      transactionId,
      details,
      message,
      isAnonymous,
    });

    await newDonation.save();
    res.json({ message: "✅ Donation recorded", donation: newDonation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Get donations by NGO
app.get("/api/donations/ngo/:ngoId", async (req, res) => {
  try {
    const donations = await Donation.find({ ngoId: req.params.ngoId }).populate("campaignId");
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Get donations by Donor
app.get("/api/donations/donor/:donorId", async (req, res) => {
  try {
    const donations = await Donation.find({ donorId: req.params.donorId })
      .populate({
        path: "campaignId",
        select: "title ngoId",
        populate: { path: "ngoId", select: "orgName" },
      })
      .lean();
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Cancel donation (within 5 days)
app.delete("/api/donations/:id", async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ error: "Donation not found" });

    const now = new Date();
    const donationDate = new Date(donation.donationDate);
    const diffDays = Math.floor((now - donationDate) / (1000 * 60 * 60 * 24));
    if (diffDays > 5)
      return res
        .status(400)
        .json({ error: "Cannot cancel donation after 5 days" });

    await Donation.findByIdAndDelete(req.params.id);
    res.json({ message: " Donation cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================================================================
   START SERVER
======================================================================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
