import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
  LineChart, Line
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const DonationAnalytics = () => {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/donations`)
      .then((res) => setDonations(res.data))
      .catch((err) => console.error("Error fetching donations:", err));
  }, []);

  // ✅ Summary
  const totalMoney = donations.reduce((sum, d) => sum + (d.amount || 0), 0);
  const uniqueDonors = new Set(donations.map((d) => d.donorEmail)).size;
  const totalContributions = donations.length;

  // ✅ Pie Chart: donation types
  const donationTypeData = donations.reduce((acc, curr) => {
    const type = curr.donationType || "unknown";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});
  const pieData = Object.entries(donationTypeData).map(([type, count]) => ({
    name: type,
    value: count,
  }));

  // ✅ Bar Chart: amount per campaign
  const amountPerCampaign = donations.reduce((acc, curr) => {
    if (curr.donationType === "money" && curr.amount) {
      const campaignName =
        typeof curr.campaignId === "object" && curr.campaignId.title
          ? curr.campaignId.title
          : curr.campaignId; // fallback to ID
      acc[campaignName] = (acc[campaignName] || 0) + curr.amount;
    }
    return acc;
  }, {});
  const barData = Object.entries(amountPerCampaign).map(([name, amount]) => ({
    name,
    amount,
  }));

  // ✅ Line Chart: donations over time
  const donationByDate = donations.reduce((acc, curr) => {
    const date = new Date(curr.createdAt).toLocaleDateString();
    acc[date] = (acc[date] || 0) + (curr.amount || 0);
    return acc;
  }, {});
  const lineData = Object.entries(donationByDate).map(([date, total]) => ({
    date,
    total,
  }));

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Donation Analytics</h2>

      <div style={{
        display: "flex",
        justifyContent: "space-around",
        background: "#f9f9f9",
        padding: "1rem",
        borderRadius: "10px",
        marginBottom: "2rem",
        textAlign: "center"
      }}>
        <div><strong>Total Donations:</strong><br /> ₹{totalMoney}</div>
        <div><strong>Unique Donors:</strong><br /> {uniqueDonors}</div>
        <div><strong>Total Contributions:</strong><br /> {totalContributions}</div>
      </div>

     
      <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
        {/* Pie Chart */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <h3>Donations by Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <h3>Money Donated per Campaign</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#82ca9d" name="Amount (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <h3>Money Donations Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="total" stroke="#ff7300" name="₹ Collected" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DonationAnalytics;
