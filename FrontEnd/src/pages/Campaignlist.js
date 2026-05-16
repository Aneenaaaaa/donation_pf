import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Campaignlist.css"; // Ensure styles are defined here
import HomeNavbar from "../Components/HomeNavbar";
import Footer from "../Components/Footer"
const AllCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/campaigns`)
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.campaigns;
        setCampaigns(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch campaigns:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading campaigns...</p>;

  return (
    
    <div>
        <HomeNavbar />
    <section className="campaigns-section">
      <h2 className="campaigns-heading"></h2>

      <div className="campaigns-container">
        {campaigns.length > 0 ? (
          campaigns.map((campaign) => (
            <div className="campaign-card" key={campaign._id}>
              <img
                src={campaign.imageUrl}
                alt={campaign.title}
                className="campaign-image"
              />
              <div className="campaign-content">
                <h3>{campaign.title}</h3>
                <p>{campaign.description}</p>
                <p><strong>Goal:</strong> ₹{campaign.goal}</p>
                <p><strong>Category:</strong> {campaign.category}</p>
                <p><strong>Dates:</strong> {campaign.startDate?.slice(0, 10)} to {campaign.endDate?.slice(0, 10)}</p>
                <p>
                  <strong>Organized by:</strong>{" "}
                  {typeof campaign.ngoId === "object"
                    ? campaign.ngoId.orgName
                    : campaign.ngoId}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p>No campaigns found.</p>
        )}
      </div>
    </section>
    <Footer />
    </div>
  );
};

export default AllCampaigns;
