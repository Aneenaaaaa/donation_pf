import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Campaigns.css";

const Campaigns = ({ showSearch = false }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/campaigns`)
      .then((res) => setCampaigns(Array.isArray(res.data) ? res.data : res.data.campaigns))
      .catch((err) => console.error("Error fetching campaigns:", err));
  }, []);

  const handleDonateClick = (campaign) => {
    navigate("/donation-form", { state: { campaign } });
  };

  let filteredCampaigns = campaigns.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!showSearch) {
    filteredCampaigns = filteredCampaigns.slice(-3);
  }

  return (
    <div>
   
    <section className="campaigns-section">
       <h2 className="campaigns-heading"></h2>
     

      {showSearch && (
        <div style={{ textAlign: "center", margin: "1rem 0" }}>
          <input
            type="text"
            placeholder="Search campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "0.5rem 1rem",
              width: "50%",
              maxWidth: "400px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
        </div>
      )}

      <div className="campaigns-container">
        {filteredCampaigns.length > 0 ? (
          filteredCampaigns.map((campaign) => (
            <div className="campaign-card" key={campaign._id}>
              <img src={campaign.imageUrl} alt={campaign.title} />
              <div className="campaign-content">
                <h3>{campaign.title}</h3>
                <p>{campaign.description}</p>

                {campaign.ngoId && (
                  <p>
                    <strong>Organized by:</strong>{" "}
                    {typeof campaign.ngoId === "object"
                      ? campaign.ngoId.orgName
                      : campaign.ngoId}
                  </p>
                )}

                <button onClick={() => handleDonateClick(campaign)}>
                  Donate Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No campaigns found.</p>
        )}
      </div>
    </section>
    </div>
  );
};

export default Campaigns;
