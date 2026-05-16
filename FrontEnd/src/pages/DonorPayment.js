import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import axios from "axios";
import "./DonorPayment.css";

const DonorPayment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { campaign, form, donationType, isAnonymous, user } = location.state || {};

  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState(false);

  useEffect(() => {
    if (!form) navigate("/donation_form"); // fallback if no data
  }, [form, navigate]);

  // Generate UPI QR code
  // Generate UPI QR code
const generateQRCode = async () => {
  if (!form.amount || isNaN(form.amount) || form.amount <= 0) {
    alert("Please enter a valid amount.");
    return;
  }

  const txnId = `txn_${Date.now()}`;
  setTransactionId(txnId);

  const merchantUPI = "neetaramnivas@oksbi";
  const merchantName = "Neeta A Suresh";

  const note = `Donation for campaign: ${campaign.title}, Txn: ${txnId}`;
  const upiUrl = `upi://pay?pa=${merchantUPI}&pn=${merchantName}&tid=${txnId}&tr=${txnId}&tn=${note}&am=${form.amount}&cu=INR`;

  setQrCodeUrl(upiUrl);

  try {
    await axios.post("http://localhost:5000/api/payment/initiate", {
      transactionId: txnId,
      amount: form.amount,
      userId: user._id,
      userPhone: form.donorPhone,
      paymentUrl: upiUrl,
    });
    console.log("Payment initiated successfully.");
  } catch (err) {
    console.error("Payment initiation failed:", err);
    alert("Error creating payment record. Please try again.");
  }
};

  // Complete Payment
  const completePayment = async () => {
    if (!qrCodeUrl || !transactionId) {
      alert("Please generate the QR code first.");
      return;
    }

    try {
      // Save payment & donation to backend
      const res = await axios.post("http://localhost:5000/api/payment/complete", {
        transactionId,
        amount: form.amount,
        userId: user._id,
        userPhone: form.donorPhone,
        campaignId: campaign._id,
        donorName: form.donorName,
        donorEmail: form.donorEmail,
        donorAddress: form.donorAddress,
        donationType,
        isAnonymous,
        message: form.message
      });

      console.log("Payment completed:", res.data);
      setPaymentStatus(true);
    } catch (err) {
      console.error("Payment error:", err);
      alert("❌ Payment failed. Please try again.");
    }
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div className="donor-payment-page">
      <h2>Complete Your Payment</h2>
      <p>Campaign: {campaign.title}</p>

      <div className="payment-fields">
        <label>Amount (₹)</label>
        <input type="number" value={form.amount} readOnly />

        <label>Phone Number</label>
        <input type="text" value={form.donorPhone} readOnly />
      </div>

      <button onClick={generateQRCode} className="generate-qr-btn">
        Generate UPI QR Code
      </button>

      {qrCodeUrl && (
        <div className="qr-code-container">
          <h3>Scan this QR code to pay:</h3>
          <QRCodeCanvas value={qrCodeUrl} size={256} />
        </div>
      )}

      {qrCodeUrl && !paymentStatus && (
        <button onClick={completePayment} className="complete-payment-btn">
          Complete Payment
        </button>
      )}

      {paymentStatus && (
        <div className="payment-success">
          <h3>✅ Payment Successful!</h3>
          <p>Transaction ID: {transactionId}</p>
          <p>Amount: ₹{form.amount}</p>
          <p>Thank you for your donation!</p>
        </div>
      )}
    </div>
  );
};

export default DonorPayment;
