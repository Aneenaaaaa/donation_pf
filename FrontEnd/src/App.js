// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// import Navbar from "./Components/Navbar";
// import Hero from "./Components/Hero";
// import Campaigns from "./Components/Campaigns";
// import Footer from "./Components/Footer"; // ✅ import Footer

// import Profile from "./pages/Profile";
// import Donate from "./pages/Donate";
// import Donation_History from "./pages/Donation_History";
// import DonationFormPage from "./pages/DonationFormPage";
// import LoginForm from "./pages/Donor_login";
// import RegisterForm from "./pages/Donor_register";

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   return (
//     <Router>
      
//       {/* Navbar always visible for logged-in users */}
//       {isLoggedIn && <Navbar />}

//       <Routes>
//         {/* Public Routes: Login/Register */}
//         {!isLoggedIn && (
//           <>
//             <Route
//               path="/login"
//               element={<LoginForm setIsLoggedIn={setIsLoggedIn} />}
//             />
//             <Route path="/register" element={<RegisterForm />} />
//             <Route path="*" element={<Navigate to="/login" />} />
//           </>
//         )}

//         {/* Protected Routes: Home, Profile, Donate, etc. */}
//         {isLoggedIn && (
//           <>
//             <Route
//               path="/"
//               element={
//                 <>
//                   <Hero />
//                   <Campaigns />
//                   <Footer /> {/* ✅ Add footer here for home page */}
//                 </>
//               }
//             />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/donate" element={<Donate />} />
//             <Route path="/donation_history" element={<Donation_History />} />
//             <Route
//               path="/donate-campaigns"
//               element={
//                 <>
//                   <Campaigns showSearch={true} />
//                   <Footer /> {/* optional if you want footer here too */}
//                 </>
//               }
//             />
//             <Route path="/donation-form" element={<DonationFormPage />} />
//             <Route path="*" element={<Navigate to="/" />} />
//           </>
//         )}
//       </Routes>
//     </Router>
//   );
// }

// export default App;










import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// ===== Friend’s Public Pages =====
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

// ===== Donor Pages (Your Part) =====
import Profile from "./pages/Profile";
import Donate from "./pages/Donate";
import Donation_History from "./pages/Donation_History";
import DonationFormPage from "./pages/DonationFormPage";
import LoginForm from "./pages/Donor_login";
import RegisterForm from "./pages/Donor_register";
import Hero from "./Components/Hero";
import Campaigns from "./Components/Campaigns";

// ===== Common Components =====
import HomeNavbar from "./Components/HomeNavbar";  // Friend’s navbar
import Footer from "./Components/Footer";          // Friend’s footer
import DonorNavbar from "./Components/Navbar";     // Your donor navbar
import DonorFooter from "./Components/Footer";     // Your donor footer (optional)

// ===== Styles (Friend’s) =====
import "./pages/Home.css";
import "./Components/HomeNavbar.css";
import "./Components/Footer.css";
import "./pages/About.css";
import "./pages/Contact.css";
import "./pages/loginform.css";

function App() {
  const [isDonorLoggedIn, setIsDonorLoggedIn] = useState(false);

  return (
    <Router>
      {/* Navbar changes based on login */}
      {!isDonorLoggedIn ? <HomeNavbar /> : <DonorNavbar />}

      <main>
        <Routes>
          {/* ========== PUBLIC SIDE (Friend’s App) ========== */}
          {!isDonorLoggedIn && (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />

              {/* Donor login/register routes */}
              <Route
                path="/login-donor"
                element={<LoginForm setIsLoggedIn={setIsDonorLoggedIn} />}
              />
              <Route path="/donor-register" element={<RegisterForm />} />

              {/* You can later add /login-ngo route here if NGO side is ready */}

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}

          {/* ========== DONOR SIDE (Your App) ========== */}
          {isDonorLoggedIn && (
            <>
              <Route
                path="/"
                element={
                  <>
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
                    <Campaigns showSearch={true} />
                    <DonorFooter />
                  </>
                }
              />
              <Route path="/donation-form" element={<DonationFormPage />} />

              {/* Logout */}
              <Route
                path="/logout"
                element={
                  <Navigate
                    to="/"
                    replace
                    onClick={() => setIsDonorLoggedIn(false)}
                  />
                }
              />

              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </main>

      {/* Show Footer only for public side */}
      {!isDonorLoggedIn && <Footer />}
    </Router>
  );
}

export default App;




