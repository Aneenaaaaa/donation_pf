import React, { useEffect, useState } from 'react';
import './MyCampaignsPage.css';
import NgoNavbar from './NgoNavbar';  // ✅ adjust path as needed
import Footer from './Footer'; 
//import { FaTrash } from 'react-icons/fa'; // 🗑 Delete icon from react-icons

const MyCampaignsPage = () => {
  const ngoData = JSON.parse(localStorage.getItem('ngo'));
  const ngoId = ngoData?.id;

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedCampaignId, setExpandedCampaignId] = useState(null);

  // Fetch campaigns
  useEffect(() => {
    if (!ngoId) {
      setError('NGO ID not found');
      setLoading(false);
      return;
    }

    const fetchCampaigns = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`http://localhost:5000/api/campaigns/ngo/${ngoId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch campaigns: ${response.statusText}`);
        }
        const data = await response.json();
        setCampaigns(data.campaigns || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, [ngoId]);

  // Toggle "Details" section
  const toggleDetails = (id) => {
    setExpandedCampaignId(expandedCampaignId === id ? null : id);
  };

  // Handle Delete Campaign
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this campaign?');
    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/api/campaigns/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Delete failed: ${response.statusText}`);
      }

      // Remove from local state
      setCampaigns((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert(`Error deleting campaign: ${err.message}`);
    }
  };

  // Conditional UI Rendering
  if (loading) return <div className="loading">Loading campaigns...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (campaigns.length === 0) return <div className="no-campaigns">No campaigns found.</div>;

  return (
    <>
    <NgoNavbar /> {/* ✅ Top Navbar */}
    <div className="my-campaigns-container">
      <h2>My Campaigns</h2>
      <div className="campaign-list">
        {campaigns.map((campaign) => (
          <div key={campaign._id} className="campaign-card">
            <h3>{campaign.title}</h3>
            <p><strong>Goal:</strong> ₹{campaign.goal?.toLocaleString()}</p>

            {expandedCampaignId === campaign._id ? (
              <div className="expanded-section">
                <p><strong>Description:</strong> {campaign.description || 'No description available'}</p>
                <p><strong>Start Date:</strong> {campaign.startDate ? new Date(campaign.startDate).toLocaleDateString() : '-'}</p>
                <p><strong>End Date:</strong> {campaign.endDate ? new Date(campaign.endDate).toLocaleDateString() : '-'}</p>

                <div className="campaign-actions">
                  <button className="details-btn" onClick={() => toggleDetails(campaign._id)}>
                    Hide Details
                  </button>

                  <button className="delete-btn" onClick={() => handleDelete(campaign._id)} title="Delete campaign">
                   {/*  <FaTrash /> */} 
                  </button>
                </div>
              </div>
            ) : (
              <button className="details-btn" onClick={() => toggleDetails(campaign._id)}>
                Details
              </button>
            )}
          </div>
        ))}
      </div>

    </div>
       <Footer /> {/* ✅ Bottom Footer */}
  </>
  );
};

export default MyCampaignsPage;