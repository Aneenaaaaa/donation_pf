import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from "react-router-dom";

// ===== Public Pages =====
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

// ===== Donor Components =====
import Profile from "./pages/Profile";
import Donate from "./pages/Donate";
import Donation_History from "./pages/Donation_History";
import DonationFormPage from "./pages/DonationFormPage";
import DonorLogin from "./pages/Donor_login";
import DonorRegister from "./pages/Donor_register";
import Campaignlist from "./pages/Campaignlist";
import Hero from "./Components/Hero";
import Campaigns from "./Components/Campaigns";
import DonorNavbar from "./Components/Navbar";
import DonorFooter from "./Components/Footer";
import DonationAnalytics from "./pages/DonationAnalytics";


// ===== NGO Components =====
import CreateCampaignPage from "./Components/CreateCampaignPage";
import MyCampaignsPage from "./Components/MyCampaignsPage";
import CampaignAnalyticsPage from "./Components/CampaignAnalyticsPage";
import NgoDashboard from "./pages/NgoDashboard";
import ProfilePage from "./pages/ProfilePage";
import NgoLoginForm from "./Components/NgoLoginForm";
import NgoRegisterForm from "./Components/NgoRegisterForm";

// ===== Common Components =====
import HomeNavbar from "./Components/HomeNavbar";
import NgoNavbar from "./Components/NgoNavbar";
import Footer from "./Components/Footer";

// ===== Styles =====
import "./App.css";
import "./pages/Home.css";
import "./Components/HomeNavbar.css";
import "./Components/Footer.css";
import "./pages/About.css";
import "./pages/Contact.css";
import "./pages/Campaignlist.css";
import "./pages/loginform.css";

function App() {
  const [isDonorLoggedIn, setIsDonorLoggedIn] = useState(false);
  const [ngo, setNgo] = useState(null);

  useEffect(() => {
    const storedNgo = localStorage.getItem("ngo");
    if (storedNgo) {
      setNgo(JSON.parse(storedNgo));
    }
  }, []);

  return (
    <Router>
      <main>
        <Routes>
          {/* ================= PUBLIC SIDE ================= */}
          <Route
            path="/"
            element={
              <>
                <HomeNavbar />
                <Home />
                <Footer />
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/camplaignlist" element={<Campaignlist />} />
             <Route path="/CampaignAnalytics" element={<CampaignAnalyticsPage/>} />

          {/* Donor Auth Routes */}
          <Route path="/login-donor" element={<DonorLogin setIsLoggedIn={setIsDonorLoggedIn} />} />
          <Route path="/donor-register" element={<DonorRegister />} />

          {/* NGO Auth Routes */}
          <Route path="/login-ngo" element={<NgoLoginForm onLogin={setNgo} />} />
          <Route path="/register" element={<NgoRegisterForm />} />

          {/* ================= DONOR SIDE ================= */}
          {isDonorLoggedIn && (
            <>
              <Route
                path="/donor-home"
                element={
                  <>
                    <DonorNavbar />
                    <Hero />
                    <Campaigns />
                    <DonorFooter />
                  </>
                }
              />
              <Route path="/profile" element={<Profile />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/donation_history" element={<Donation_History />} />
              <Route
                path="/donate-campaigns"
                element={
                  <>
                    <DonorNavbar />
                    <Campaigns showSearch={true} />
                    <DonorFooter />
                  </>
                }
              />
              <Route path="/donation-form" element={<DonationFormPage />} />
             

              <Route
                path="/logout-donor"
                element={
                  <Navigate
                    to="/"
                    replace
                    onClick={() => setIsDonorLoggedIn(false)}
                  />
                }
              />
            </>
          )}

          {/* ================= NGO SIDE ================= */}
          {ngo && (
            <>
              <Route
                path="/ngo-dashboard"
                element={
                  <>
                    <NgoNavbar />
                    <NgoDashboard />
                    <Footer />
                  </>
                }
              />
              <Route path="/create" element={<CreateCampaignPage ngoId={ngo._id || ngo.id} />} />
              <Route path="/my-campaigns" element={<MyCampaignsPage />} />
              <Route path="/analytics" element={<CampaignAnalyticsPage />} />
              <Route path="/profile-ngo" element={<ProfilePage setNgo={setNgo} />} />
              <Route
                path="/logout-ngo"
                element={
                  <Navigate
                    to="/"
                    replace
                    onClick={() => {
                      localStorage.removeItem("ngo");
                      setNgo(null);
                    }}
                  />
                }
              />
            </>
          )}

          {/* Redirect all unknown routes to public Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
