import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NgoDashboard.css';

const NgoDashboard = () => {
  const [ngo, setNgo] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedNgo = localStorage.getItem('ngo');
     console.log('Stored NGO from localStorage:', storedNgo); // 🔍

    if (storedNgo) {
      const parsedNgo = JSON.parse(storedNgo);
      setNgo(parsedNgo);
      const url = `http://localhost:5000/api/campaigns/ngo/${parsedNgo._id || parsedNgo.id}`;
console.log("Fetching from:", url);

      fetch(url)
        .then(res => res.json())
        .then(data => {
          if (data && data.campaigns) {
            setCampaigns(data.campaigns);
            console.log(data);
          }
        })
        .catch(err => console.error('Error fetching campaigns:', err));
    }
  }, []);

  return (
    <div className="ngo-dashboard">
      <h1 className="welcome-message">
        Welcome, <span className="username-highlight">{ngo?.username}</span>
      </h1>

      <button
        className="add-button"
        onClick={() => navigate('/create')}
        aria-label="Create new campaign"
      >
        +
      </button>

      <div className="recent-campaigns-container">
        {campaigns.length === 0 ? (
          <p>No campaigns created yet.</p>
        ) : (
          campaigns.map(campaign => (
            <div key={campaign._id} className="campaign-card">
              <img
                src={campaign.imageUrl || 'https://via.placeholder.com/150'}
                alt={campaign.title}
                className="campaign-image"
              />
              <h3 className="campaign-title">{campaign.title}</h3>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NgoDashboard;