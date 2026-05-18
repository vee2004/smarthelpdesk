import React, { useState } from 'react';
import './TicketForm.css';

function TicketForm({ onSubmit, onCancel, ticket = null }) {
  const [formData, setFormData] = useState({
    title: ticket?.title || '',
    description: ticket?.description || '',
    priority: ticket?.priority || 'MEDIUM',
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="ticket-form-container">
      <div className="form-header">
        <h2>{ticket ? 'Edit Ticket' : 'Create New Ticket'}</h2>
        <p>Fill in the details below. Our AI will suggest a solution automatically!</p>
      </div>

      <form onSubmit={handleSubmit} className="ticket-form">
        <div className="form-group">
          <label htmlFor="title">
            Title <span className="required">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Laptop not turning on"
            required
            maxLength="200"
          />
          <small>{formData.title.length}/200</small>
        </div>

        <div className="form-group">
          <label htmlFor="description">
            Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the issue in detail..."
            required
            rows="6"
            maxLength="2000"
          />
          <small>{formData.description.length}/2000</small>
        </div>

        <div className="form-group">
          <label htmlFor="priority">
            Priority <span className="required">*</span>
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            required
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-success" disabled={loading}>
            {loading ? (
              <>
                <div className="mini-spinner"></div>
                Creating...
              </>
            ) : (
              <>
                <span>🤖</span>
                {ticket ? 'Update Ticket' : 'Create with AI'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TicketForm;
