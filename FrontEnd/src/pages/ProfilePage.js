import React, { useEffect, useState } from 'react';
import NgoNavbar from '../Components/NgoNavbar';
import Footer from '../Components/Footer';
import './ProfilePage.css'; // ✅ same folder import

function ProfilePage({ setNgo }) {
  const [ngoData, setNgoData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const storedNgo = localStorage.getItem('ngo');
    if (!storedNgo) {
      setLoading(false);
      return;
    }

    const { id } = JSON.parse(storedNgo);

    fetch(`http://localhost:5000/api/ngos/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setNgoData(data);
        setFormData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch profile', err);
        setLoading(false);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('ngo');
    setNgo(null);
    window.location.href = '/ngo-login';
  };

  const handleEditToggle = () => {
    setEditMode(!editMode);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/ngos/${ngoData._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Failed to update profile');
        return;
      }

      setNgoData(data.ngo);
      setEditMode(false);
      alert('✅ Profile updated successfully!');
    } catch (error) {
      console.error('Update error:', error);
      alert('Server error. Please try again.');
    }
  };

  if (loading) return <div className="loading-text">Loading profile...</div>;
  if (!ngoData) return <div className="error-text">No NGO data found.</div>;

  return (
    <>
      <NgoNavbar />
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-heading">
            NGO Profile
            <button className="edit-btn" onClick={handleEditToggle}>
              {editMode ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {formData.imageUrl && (
            <img src={formData.imageUrl} alt="NGO" className="profile-image" />
          )}

          {editMode ? (
            <>
              <input type="text" name="orgName" value={formData.orgName || ''} onChange={handleChange} className="profile-input" placeholder="Organization Name" />
              <input type="text" name="regNumber" value={formData.regNumber || ''} onChange={handleChange} className="profile-input" placeholder="Registration Number" />
              <input type="text" name="username" value={formData.username || ''} onChange={handleChange} className="profile-input" placeholder="Username" />
              <input type="email" name="email" value={formData.email || ''} onChange={handleChange} className="profile-input" placeholder="Email" />
              <input type="text" name="phone" value={formData.phone || ''} onChange={handleChange} className="profile-input" placeholder="Phone" />
              <input type="text" name="address" value={formData.address || ''} onChange={handleChange} className="profile-input" placeholder="Address" />
              <input type="text" name="imageUrl" value={formData.imageUrl || ''} onChange={handleChange} className="profile-input" placeholder="Profile Image URL" />
              <button className="save-btn" onClick={handleSave}>Save</button>
            </>
          ) : (
            <>
              <p className="profile-detail"><span className="profile-label">Organization Name:</span> {ngoData.orgName}</p>
              <p className="profile-detail"><span className="profile-label">Registration Number:</span> {ngoData.regNumber}</p>
              <p className="profile-detail"><span className="profile-label">Username:</span> {ngoData.username}</p>
              <p className="profile-detail"><span className="profile-label">Email:</span> {ngoData.email}</p>
              <p className="profile-detail"><span className="profile-label">Phone:</span> {ngoData.phone}</p>
              <p className="profile-detail"><span className="profile-label">Address:</span> {ngoData.address}</p>
            </>
          )}

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default ProfilePage;
