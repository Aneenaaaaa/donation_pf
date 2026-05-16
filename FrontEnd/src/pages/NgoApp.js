import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import CreateCampaignPage from './components/CreateCampaignPage';
import MyCampaignsPage from './components/MyCampaignsPage';
import CampaignAnalyticsPage from './components/CampaignAnalyticsPage';
import NgoDashboard from './pages/NgoDashboard';
import ProfilePage from './pages/ProfilePage';
import NgoLoginForm from './components/NgoLoginForm';
import NgoRegisterForm from './components/NgoRegisterForm';
import './App.css';

const App = () => {
  const [ngo, setNgo] = useState(null);

  useEffect(() => {
    const storedNgo = localStorage.getItem('ngo');
    if (storedNgo) {
      setNgo(JSON.parse(storedNgo));
    }
  }, []);

  return (
    <Router>
      {ngo && (
        <nav className="navbar">
          <div className="logo">give.do</div>
          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-button active" : "nav-button"} end>
              Home
            </NavLink>
            <NavLink to="/my-campaigns" className={({ isActive }) => isActive ? "nav-button active" : "nav-button"}>
              My Campaigns
            </NavLink>
            <NavLink to="/analytics" className={({ isActive }) => isActive ? "nav-button active" : "nav-button"}>
              Analytics
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-button active" : "nav-button"}>
              Profile
            </NavLink>
          </div>
        </nav>
      )}

      <div className="page-container">
        <Routes>
          <Route path="/" element={ngo ? <NgoDashboard /> : <Navigate to="/ngo-login" />} />
          <Route path="/create" element={ngo ? <CreateCampaignPage ngoId={ngo._id || ngo.id} /> : <Navigate to="/ngo-login" />} />
          <Route path="/my-campaigns" element={ngo ? <MyCampaignsPage /> : <Navigate to="/ngo-login" />} />
          <Route path="/analytics" element={ngo ? <CampaignAnalyticsPage /> : <Navigate to="/ngo-login" />} />
          <Route path="/profile" element={ngo ? <ProfilePage setNgo={setNgo} /> : <Navigate to="/ngo-login" />} />
          <Route path="/ngo-login" element={ngo ? <Navigate to="/" /> : <NgoLoginForm onLogin={setNgo} />} />
          <Route path="/register" element={ngo ? <Navigate to="/" /> : <NgoRegisterForm />} />
          <Route path="*" element={<Navigate to={ngo ? "/" : "/ngo-login"} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;