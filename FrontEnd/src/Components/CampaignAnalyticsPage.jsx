import React, { useEffect, useState } from 'react';
import './CampaignAnalyticsPage.css';
import NgoNavbar from './NgoNavbar';
import Footer from './Footer';

const CampaignAnalyticsPage = () => {
  const ngoData = JSON.parse(localStorage.getItem('ngo'));
  const ngoId = ngoData?.id;

  const [campaigns, setCampaigns] = useState([]);
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [donationSumsByCampaign, setDonationSumsByCampaign] = useState({});

  useEffect(() => {
    if (!ngoId) {
      setError('NGO ID not found in localStorage');
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        // ✅ Step 1: Fetch all campaigns for this NGO
        const campaignsRes = await fetch(`http://localhost:5000/api/campaigns/ngo/${ngoId}`);
        if (!campaignsRes.ok) throw new Error('Failed to fetch campaigns');
        const campaignData = await campaignsRes.json();
        const campaignList = campaignData?.campaigns || campaignData || [];
        console.log('✅ Campaigns fetched:', campaignList);

        // ✅ Step 2: Fetch all donations for this NGO
        const donationsRes = await fetch(`http://localhost:5000/api/donations/ngo/${ngoId}`);
        if (!donationsRes.ok) throw new Error('Failed to fetch donations');
        const donationData = await donationsRes.json();
        const donationsList = donationData?.donations || donationData || [];
        console.log('✅ Donations fetched:', donationsList);

        setDonors(donationsList);

        // ✅ Step 3: Calculate total amount raised per campaign
        const sums = donationsList.reduce((acc, d) => {
          const campaignId =
            typeof d.campaignId === 'object' ? d.campaignId?._id : d.campaignId;
          if (!campaignId) return acc;
          acc[campaignId] = (acc[campaignId] || 0) + (Number(d.amount) || 0);
          return acc;
        }, {});
        console.log('✅ Donation sums by campaign:', sums);

        setDonationSumsByCampaign(sums);

        // ✅ Step 4: Merge donation totals with campaign list
        const updatedCampaigns = campaignList.map((c) => ({
          ...c,
          raised: sums[c._id] ?? 0,
        }));
        setCampaigns(updatedCampaigns);

        setLoading(false);
      } catch (err) {
        console.error('❌ Error fetching analytics:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [ngoId]);

  if (loading) return <div>Loading analytics...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;
  if (campaigns.length === 0) return <div>No campaigns found for this NGO.</div>;

  // ✅ Total stats
  const totalAmountRaised = Object.values(donationSumsByCampaign).reduce(
    (a, b) => a + b,
    0
  );
  const totalGoal = campaigns.reduce((a, c) => a + (c.goal ?? 0), 0);
  const totalDonors = donors.length;

  // ✅ Top earning campaign
  const topCampaign = campaigns.reduce((top, curr) => {
    const currRaised = curr.raised ?? 0;
    return currRaised > (top.raised ?? 0) ? curr : top;
  }, campaigns[0] || {});

  // ✅ Progress percentage
  const progressPercent = totalGoal
    ? Math.min((totalAmountRaised / totalGoal) * 100, 100)
    : 0;

  return (
    <>
      <NgoNavbar />
      <div className="analytics-container">
        <h2>Campaign Analytics</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Campaigns</h3>
            <p>{campaigns.length}</p>
          </div>

          <div className="stat-card">
            <h3>Total Amount Raised</h3>
            <p>₹{totalAmountRaised.toLocaleString()}</p>
          </div>

          <div className="stat-card">
            <h3>Total Goal</h3>
            <p>₹{totalGoal.toLocaleString()}</p>
          </div>

          <div className="stat-card">
            <h3>Total Donors</h3>
            <p>{totalDonors}</p>
          </div>

          <div className="stat-card top-campaign">
            <h3>Top Campaign</h3>
            <p>{topCampaign?.title || 'N/A'}</p>
            <p>Raised: ₹{(topCampaign?.raised ?? 0).toLocaleString()}</p>
          </div>
        </div>

        <div className="progress-summary">
          <h3>Overall Fundraising Progress</h3>
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: progressPercent === 100 ? '#28a745' : '#007bff',
              }}
            ></div>
          </div>
          <p>{progressPercent.toFixed(1)}% of total goal reached</p>
        </div>

        <div className="donor-list">
          <h3>Donor Details</h3>
          {donors.length === 0 ? (
            <p>No donors yet.</p>
          ) : (
            <table className="donor-table">
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Amount</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                {donors.map((d) => (
                  <tr key={d._id}>
                    <td>
                      {typeof d.campaignId === 'object'
                        ? d.campaignId?.title
                        : d.campaignId}
                    </td>
                    <td>{d.donorName}</td>
                    <td>{d.donorEmail}</td>
                    <td>{d.donorPhone}</td>
                    <td>₹{(d.amount ?? 0).toLocaleString()}</td>
                    <td>{d.donationType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CampaignAnalyticsPage;
