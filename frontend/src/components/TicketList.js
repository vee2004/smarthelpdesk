import React from 'react';
import './TicketList.css';
import TicketCard from './TicketCard';

function TicketList({ tickets, loading, onSelectTicket, selectedId }) {
  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="ticket-list">
      <div className="ticket-list-header">
        <h2>All Tickets</h2>
        <span className="ticket-count">{tickets.length} tickets</span>
      </div>
      <div className="ticket-list-items">
        {tickets.length === 0 ? (
          <div className="no-tickets">
            <p>No tickets found</p>
            <span>Create your first ticket to get started!</span>
          </div>
        ) : (
          tickets.map(ticket => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onClick={() => onSelectTicket(ticket)}
              isSelected={ticket.id === selectedId}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TicketList;
