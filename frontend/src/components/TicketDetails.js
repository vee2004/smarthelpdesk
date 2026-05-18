import React, { useState } from 'react';
import './TicketDetails.css';

function TicketDetails({ ticket, onUpdate, onDelete, onClose }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: ticket.title,
    description: ticket.description,
    priority: ticket.priority,
  });

  const handleUpdate = async () => {
    await onUpdate(ticket.id, editData);
    setIsEditing(false);
  };

  const getPriorityColor = (priority) => {
    const colors = {
      LOW: '#3B82F6',
      MEDIUM: '#F59E0B',
      HIGH: '#EF4444',
      CRITICAL: '#DC2626',
    };
    return colors[priority] || '#6B7280';
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="ticket-details">
      <div className="details-header">
        <div>
          <h2>Ticket Details</h2>
          <span className="ticket-number">#{ticket.id}</span>
        </div>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      {isEditing ? (
        <div className="edit-mode">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={editData.title}
              onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={editData.description}
              onChange={(e) => setEditData({ ...editData, description: e.target.value })}
              rows="6"
            />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select
              value={editData.priority}
              onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
          <div className="edit-actions">
            <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button className="btn btn-success" onClick={handleUpdate}>
              Save Changes
            </button>
          </div>
        </div>
      ) : (
        <div className="view-mode">
          <div className="details-section">
            <div className="section-header">
              <h3>📝 Ticket Information</h3>
              <div className="ticket-badges">
                <span className="badge" style={{ background: getPriorityColor(ticket.priority) }}>
                  {ticket.priority}
                </span>
                <span className="badge status-badge">
                  {ticket.status.replace('_', ' ')}
                </span>
              </div>
            </div>
            <div className="info-item">
              <strong>Title:</strong>
              <p>{ticket.title}</p>
            </div>
            <div className="info-item">
              <strong>Description:</strong>
              <p>{ticket.description}</p>
            </div>
          </div>

          {ticket.aiSuggestedSolution && (
            <div className="details-section ai-section">
              <div className="section-header">
                <h3>🤖 AI Suggested Solution</h3>
                <span className="ai-indicator">Powered by Llama 3.1</span>
              </div>
              <div className="ai-solution">
                <p>{ticket.aiSuggestedSolution}</p>
              </div>
            </div>
          )}

          <div className="details-section">
            <div className="section-header">
              <h3>⏰ Timeline</h3>
            </div>
            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-label">Created:</span>
                <span className="timeline-value">{formatDateTime(ticket.createdAt)}</span>
              </div>
              <div className="timeline-item">
                <span className="timeline-label">Updated:</span>
                <span className="timeline-value">{formatDateTime(ticket.updatedAt)}</span>
              </div>
            </div>
          </div>

          <div className="details-actions">
            <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
              ✏️ Edit
            </button>
            <button className="btn btn-danger" onClick={() => onDelete(ticket.id)}>
              🗑️ Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TicketDetails;
