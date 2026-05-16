import React, { useState, useEffect } from 'react';
import './CreateCampaignPage.css';

const categories = [
  'Education',
  'Health',
  'Disaster Relief',
  'Environment',
  'Animal Welfare',
  'Other',
];

const fallbackImage =
  'https://via.placeholder.com/150?text=Image+Not+Available';

const CreateCampaignPage = ({ ngoId }) => {
  const [campaign, setCampaign] = useState({
    title: '',
    description: '',
    goal: '',
    startDate: '',
    endDate: '',
    category: '',
    imageUrl: '',
    ngoId: '',
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (ngoId) {
      setCampaign(prev => ({
        ...prev,
        ngoId,
      }));
    }
  }, [ngoId]);

  const validate = () => {
    const newErrors = {};

    if (!campaign.title.trim()) newErrors.title = 'Title is required.';
    if (!campaign.description.trim()) newErrors.description = 'Description is required.';
    if (!campaign.goal) newErrors.goal = 'Goal amount is required.';
    else if (Number(campaign.goal) <= 0) newErrors.goal = 'Goal must be greater than 0.';
    if (!campaign.startDate) newErrors.startDate = 'Start date is required.';
    if (!campaign.endDate) newErrors.endDate = 'End date is required.';
    if (campaign.startDate && campaign.endDate && new Date(campaign.startDate) > new Date(campaign.endDate)) {
      newErrors.endDate = 'End date must be after start date.';
    }
    if (!campaign.category) newErrors.category = 'Category is required.';
    if (!campaign.ngoId) newErrors.ngoId = 'NGO ID is missing.';

    if (campaign.imageUrl) {
      try {
        new URL(campaign.imageUrl);
      } catch {
        newErrors.imageUrl = 'Image URL is invalid.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // For goal, make sure to accept only positive numbers or empty string
    if (name === 'goal') {
      if (value === '' || (/^\d+$/.test(value) && Number(value) >= 0)) {
        setCampaign(prev => ({
          ...prev,
          [name]: value,
        }));
      }
    } else {
      setCampaign(prev => ({
        ...prev,
        [name]: value,
      }));
    }

    // Reset image error if user edits imageUrl
    if (name === 'imageUrl') {
      setImageError(false);
    }

    // Clear individual field errors on change
    setErrors(prevErrors => {
      const newErrors = { ...prevErrors };
      delete newErrors[name];
      return newErrors;
    });

    // Clear global message
    setMessage({ text: '', type: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    if (!validate()) {
      setMessage({ text: 'Please fix the errors above.', type: 'error' });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...campaign,
          goal: Number(campaign.goal),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ text: data.error || 'Failed to create campaign', type: 'error' });
        setLoading(false);
        return;
      }

      setMessage({ text: '🎉 Campaign successfully created!', type: 'success' });
      setCampaign({
        title: '',
        description: '',
        goal: '',
        startDate: '',
        endDate: '',
        category: '',
        imageUrl: '',
        ngoId,
      });
      setErrors({});
    } catch (error) {
      console.error('Submission error:', error);
      setMessage({ text: 'Server error. Please try later.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page-container">
      <div className="create-form-wrapper">
        <h2>Create Campaign</h2>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">Title*:</label>
            <input
              type="text"
              id="title"
              name="title"
              value={campaign.title}
              onChange={handleChange}
              className={errors.title ? 'input-error' : ''}
            />
            {errors.title && <small className="error-text">{errors.title}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description*:</label>
            <textarea
              id="description"
              name="description"
              value={campaign.description}
              onChange={handleChange}
              rows={5}
              className={errors.description ? 'input-error' : ''}
            />
            {errors.description && <small className="error-text">{errors.description}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="goal">Goal Amount*:</label>
            <input
              type="number"
              id="goal"
              name="goal"
              min="1"
              value={campaign.goal}
              onChange={handleChange}
              className={errors.goal ? 'input-error' : ''}
            />
            {errors.goal && <small className="error-text">{errors.goal}</small>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startDate">Start Date*:</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={campaign.startDate}
                onChange={handleChange}
                className={errors.startDate ? 'input-error' : ''}
              />
              {errors.startDate && <small className="error-text">{errors.startDate}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="endDate">End Date*:</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={campaign.endDate}
                onChange={handleChange}
                className={errors.endDate ? 'input-error' : ''}
              />
              {errors.endDate && <small className="error-text">{errors.endDate}</small>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category*:</label>
            <select
              id="category"
              name="category"
              value={campaign.category}
              onChange={handleChange}
              className={errors.category ? 'input-error' : ''}
            >
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <small className="error-text">{errors.category}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="imageUrl">Image URL (optional):</label>
            <input
              type="text"
              id="imageUrl"
              name="imageUrl"
              value={campaign.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className={errors.imageUrl ? 'input-error' : ''}
            />
            {errors.imageUrl && <small className="error-text">{errors.imageUrl}</small>}
          </div>

          {campaign.imageUrl && (
            <div className="image-preview">
              <strong>Image Preview:</strong><br />
              <img
                src={imageError ? fallbackImage : campaign.imageUrl}
                alt="Preview"
                className="preview-img"
                onError={() => setImageError(true)}
                onLoad={() => setImageError(false)}
              />
              {imageError && <small className="error-text">Failed to load image.</small>}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="ngoId">NGO ID:</label>
            <input
              type="text"
              id="ngoId"
              name="ngoId"
              value={campaign.ngoId}
              readOnly
              className="readonly-input"
            />
            {errors.ngoId && <small className="error-text">{errors.ngoId}</small>}
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Campaign'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCampaignPage;