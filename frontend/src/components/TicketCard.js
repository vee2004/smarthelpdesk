import React from 'react';
import './TicketCard.css';

function TicketCard({ ticket, onClick, isSelected }) {
  const getPriorityClass = (priority) => {
    return `priority-${priority.toLowerCase()}`;
  };

  const getStatusClass = (status) => {
    return `status-${status.toLowerCase().replace('_', '-')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));

    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div
      className={`ticket-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="ticket-card-header">
        <span className={`ticket-priority ${getPriorityClass(ticket.priority)}`}>
          {ticket.priority}
        </span>
        <span className={`ticket-status ${getStatusClass(ticket.status)}`}>
          {ticket.status.replace('_', ' ')}
        </span>
      </div>
      <h3 className="ticket-title">{ticket.title}</h3>
      <p className="ticket-description">
        {ticket.description.length > 100
          ? ticket.description.substring(0, 100) + '...'
          : ticket.description}
      </p>
      <div className="ticket-card-footer">
        <span className="ticket-id">#{ticket.id}</span>
        <span className="ticket-time">
          {formatDate(ticket.createdAt)}
        </span>
      </div>
      {ticket.aiSuggestedSolution && (
        <div className="ai-badge">
          <span>🤖</span> AI Suggested
        </div>
      )}
    </div>
  );
}

export default TicketCard;
