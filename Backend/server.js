// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const multer = require("multer");
// const path = require("path");
// require("dotenv").config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // ===== MULTER SETUP (Profile Image Upload) =====
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // Save images in uploads folder
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname)); // Unique file name
//   },
// });
// const upload = multer({ storage });

// // Serve uploaded images statically
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // ===== MODELS =====
// const User = require("./models/User");
// const Campaign = require("./models/Campaign");
// const Donation = require("./models/Donation");
// const NgoUser = require("./models/NgoUser"); // ✅ new import

// // ===== MONGO CONNECTION =====
// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("✅ MongoDB connected"))
// .catch(err => console.error(err));

// // ===== AUTH ROUTES =====

// // Register
// app.post("/register", async (req, res) => {
//   try {
//     const { username, phone, email, password } = req.body;
//     const existing = await User.findOne({ email });
//     if (existing) return res.status(400).json({ error: "User already exists" });

//     const newUser = new User({ username, phone, email, password });
//     await newUser.save();

//     res.json({ message: "✅ Registration successful", user: newUser });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Login
// app.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email, password }); // plain text check (⚠️ should use bcrypt later)
//     if (!user) return res.status(401).json({ error: "Invalid email or password" });

//     res.json({ message: "✅ Login successful", user });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ===== USERS =====

// // Get user by ID
// app.get("/users/:id", async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     if (!user) return res.status(404).json({ error: "User not found" });
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Update user profile (username, email, bio, image)
// app.put("/users/:id", upload.single("image"), async (req, res) => {
//   try {
//     const { username, email, bio } = req.body;
//     const updateData = { username, email, bio };

//     // If image uploaded, save path
//     if (req.file) {
//       updateData.imageUrl = `/uploads/${req.file.filename}`;
//     }

//     const updatedUser = await User.findByIdAndUpdate(
//       req.params.id,
//       updateData,
//       { new: true }
//     );

//     res.json(updatedUser);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ===== CAMPAIGNS =====

// // // Get all campaigns with NGO name
// // app.get("/api/campaigns", async (req, res) => {
// //   try {
// //     const campaigns = await Campaign.find()
// //       .populate("ngoId", "orgName") // ✅ populate NGO name
// //       .lean();
// //     res.json(campaigns);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// app.get("/api/campaigns", async (req, res) => {
//   try {
//     const campaigns = await Campaign.find()
//       .populate("ngoId", "orgName")
//       .sort({ createdAt: 1 }) // oldest → newest
//       .lean();

//     res.json(campaigns);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Add campaign
// app.post("/api/campaigns", async (req, res) => {
//   try {
//     const newCampaign = new Campaign(req.body);
//     await newCampaign.save();
//     res.json(newCampaign);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ===== DONATIONS =====

// // Create donation
// app.post("/api/donations", async (req, res) => {
//   try {
//     const {
//       donorId,
//       campaignId,
//       donorName,
//       donorEmail,
//       donorPhone,
//       donorAddress,
//       donationType,
//       amount,
//       paymentMethod,
//       transactionId,
//       details,
//       message,
//       isAnonymous
//     } = req.body;

//     // get campaign to fetch NGO ID
//     const campaign = await Campaign.findById(campaignId);
//     if (!campaign) return res.status(404).json({ error: "Campaign not found" });

//     const newDonation = new Donation({
//       donorId,
//       campaignId,
//       ngoId: campaign.ngoId,
//       donorName,
//       donorEmail,
//       donorPhone,
//       donorAddress,
//       donationType,
//       amount,
//       paymentMethod,
//       transactionId,
//       details,
//       message,
//       isAnonymous
//     });

//     await newDonation.save();
//     res.json({ message: "✅ Donation recorded", donation: newDonation });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // // Get donations by donor
// // app.get("/api/donations/donor/:donorId", async (req, res) => {
// //   try {
// //     const donations = await Donation.find({ donorId: req.params.donorId })
// //       .populate("campaignId");
// //     res.json(donations);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // Get donations by NGO
// // Fetch all donations received by a particular NGO.
// app.get("/api/donations/ngo/:ngoId", async (req, res) => {
//   try {
//     const donations = await Donation.find({ ngoId: req.params.ngoId })
//       .populate("campaignId");
//     res.json(donations);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });






// // app.get("/api/donations/donor/:donorId", async (req, res) => {
// //   try {
// //     const donations = await Donation.find({ donorId: req.params.donorId })
// //       .populate({ path: "campaignId", select: "title" })
// //       .populate({ path: "ngoId", select: "orgName" })
// //       .lean();

// //     res.json(donations);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });


// // GET donations by donor with nested NGO population
// // Fetch all donations made by a particular donor.
// app.get("/api/donations/donor/:donorId", async (req, res) => {
//   try {
//     const donations = await Donation.find({ donorId: req.params.donorId })
//       .populate({
//         path: "campaignId",
//         select: "title ngoId",            // include NGO reference
//         populate: { path: "ngoId", select: "orgName" } // nested populate
//       })
//       .lean();

//     res.json(donations);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });





// // DELETE /api/donations/:id
// // : Cancel a donation
// app.delete("/api/donations/:id", async (req, res) => {
//   try {
//     const donation = await Donation.findById(req.params.id);
//     if (!donation) return res.status(404).json({ error: "Donation not found" });

//     const now = new Date();
//     const donationDate = new Date(donation.donationDate);
//     const diffDays = Math.floor((now - donationDate) / (1000 * 60 * 60 * 24));

//     if (diffDays > 5) {
//       return res.status(400).json({ error: "Cannot cancel donation after 5 days" });
//     }

//     await Donation.findByIdAndDelete(req.params.id);
//     res.json({ message: "✅ Donation cancelled successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });



// // ===== START SERVER =====
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs").promises; // For deleting old image files
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ===== MULTER SETUP (Profile Image Upload) =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Save uploaded images inside 'uploads/' folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Generate unique filename using timestamp
  },
});
const upload = multer({ storage });

// Serve uploaded images statically (accessible via /uploads/<filename>)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===== MODELS (User, Campaign, Donation, NgoUser) =====
const userSchema = new mongoose.Schema({
  username: String,
  phone: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bio: { type: String, default: "" },
  imageUrl: { type: String, default: "" },
  address_street: { type: String, default: "" },
  address_cityzip: { type: String, default: "" }
});
const User = mongoose.models.User || mongoose.model("User", userSchema);

const Campaign = require("./models/Campaign");
const Donation = require("./models/Donation");
const NgoUser = require("./models/NgoUser");

// ===== MONGO CONNECTION =====
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error(err));

/* ==================== AUTH ROUTES ==================== */

// 📌 REGISTER a new user
app.post("/register", async (req, res) => {
  try {
    const { username, phone, email, password } = req.body;

    // Check if user already exists with the same email
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    // Save new user to DB
    const newUser = new User({ username, phone, email, password });
    await newUser.save();

    res.json({ message: "✅ Registration successful", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 LOGIN an existing user
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Match user by email + password
    
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ error: "Invalid email or password" });

    res.json({ message: "✅ Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ==================== USER ROUTES ==================== */

// 📌 GET user by ID
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 UPDATE user profile (text fields + profile image)
app.put("/users/:id", upload.single("image"), async (req, res) => {
  try {
    const { username, email, bio, phone, address_street, address_cityzip, imageUrl } = req.body;

    // Find user first
    const userToUpdate = await User.findById(req.params.id);
    if (!userToUpdate) return res.status(404).json({ error: "User not found" });

    const updateData = { username, email, bio, phone, address_street, address_cityzip };
    let oldImagePath = userToUpdate.imageUrl;
    let imageRemoved = false;

    // If frontend explicitly removes image
    if (imageUrl === "") {
        if (oldImagePath) imageRemoved = true;
        updateData.imageUrl = "";
    } else if (imageUrl !== undefined) {
        // If frontend keeps same existing path
        updateData.imageUrl = imageUrl;
    }

    // If a new file uploaded, replace old image
    if (req.file) {
        oldImagePath = userToUpdate.imageUrl;
        imageRemoved = true;
        updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    // Delete old image from filesystem if replaced/removed
    if (imageRemoved && oldImagePath && oldImagePath.startsWith("/uploads/")) {
        try {
            const absolutePath = path.join(__dirname, oldImagePath);
            await fs.unlink(absolutePath);
            console.log(`🗑️ Deleted old image: ${absolutePath}`);
        } catch (error) {
            if (error.code !== 'ENOENT') console.error("Error deleting old file:", error);
        }
    }

    // Save updated user in DB
    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updatedUser);
  } catch (err) {
    console.error("User update failed:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ==================== CAMPAIGN ROUTES ==================== */

// 📌 GET all campaigns (sorted by createdAt, includes NGO name)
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

// 📌 CREATE a new campaign
app.post("/api/campaigns", async (req, res) => {
  try {
    const newCampaign = new Campaign(req.body);
    await newCampaign.save();
    res.json(newCampaign);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ==================== DONATION ROUTES ==================== */

// 📌 CREATE a donation for a campaign
app.post("/api/donations", async (req, res) => {
  try {
    const { donorId, campaignId, donorName, donorEmail, donorPhone, donorAddress,
      donationType, amount, paymentMethod, transactionId, details, message, isAnonymous } = req.body;

    // Ensure campaign exists
    const campaign = await Campaign.findById(campaignId);
    if (!campaign) return res.status(404).json({ error: "Campaign not found" });

    // Save donation
    const newDonation = new Donation({
      donorId, campaignId, ngoId: campaign.ngoId, donorName, donorEmail,
      donorPhone, donorAddress, donationType, amount, paymentMethod,
      transactionId, details, message, isAnonymous
    });

    await newDonation.save();
    res.json({ message: "✅ Donation recorded", donation: newDonation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 GET all donations for an NGO (by NGO ID)
app.get("/api/donations/ngo/:ngoId", async (req, res) => {
  try {
    const donations = await Donation.find({ ngoId: req.params.ngoId }).populate("campaignId");
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 GET all donations made by a donor (by donor ID, with campaign & NGO info)
app.get("/api/donations/donor/:donorId", async (req, res) => {
  try {
    const donations = await Donation.find({ donorId: req.params.donorId })
      .populate({
        path: "campaignId",
        select: "title ngoId",
        populate: { path: "ngoId", select: "orgName" }
      })
      .lean();
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 DELETE (Cancel) a donation (only allowed within 5 days)
app.delete("/api/donations/:id", async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ error: "Donation not found" });

    const now = new Date();
    const donationDate = new Date(donation.donationDate);
    const diffDays = Math.floor((now - donationDate) / (1000 * 60 * 60 * 24));

    // Restrict cancellation to within 5 days
    if (diffDays > 5) {
      return res.status(400).json({ error: "Cannot cancel donation after 5 days" });
    }

    await Donation.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Donation cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ==================== START SERVER ==================== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
