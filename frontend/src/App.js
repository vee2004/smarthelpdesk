import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';
import TicketDetails from './components/TicketDetails';
import Stats from './components/Stats';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/tickets`);
      setTickets(response.data);
    } catch (error) {
      showNotification('Error fetching tickets!', 'error');
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const createTicket = async (ticketData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/tickets`, ticketData);
      setTickets([response.data, ...tickets]);
      setShowForm(false);
      showNotification('Ticket created successfully with AI suggestion!', 'success');
      setSelectedTicket(response.data);
    } catch (error) {
      showNotification('Error creating ticket!', 'error');
      console.error('Error creating ticket:', error);
    }
  };

  const updateTicket = async (id, ticketData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/tickets/${id}`, ticketData);
      setTickets(tickets.map(t => t.id === id ? response.data : t));
      showNotification('Ticket updated successfully!', 'success');
      setSelectedTicket(response.data);
    } catch (error) {
      showNotification('Error updating ticket!', 'error');
      console.error('Error updating ticket:', error);
    }
  };

  const deleteTicket = async (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      try {
        await axios.delete(`${API_BASE_URL}/tickets/${id}`);
        setTickets(tickets.filter(t => t.id !== id));
        setSelectedTicket(null);
        showNotification('Ticket deleted successfully!', 'success');
      } catch (error) {
        showNotification('Error deleting ticket!', 'error');
        console.error('Error deleting ticket:', error);
      }
    }
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="App">
      <Header onNewTicket={() => setShowForm(true)} />
      
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="container">
        <Stats tickets={tickets} />

        <div className="main-content">
          <div className="tickets-panel">
            <TicketList
              tickets={tickets}
              loading={loading}
              onSelectTicket={setSelectedTicket}
              selectedId={selectedTicket?.id}
            />
          </div>

          <div className="details-panel">
            {showForm ? (
              <TicketForm
                onSubmit={createTicket}
                onCancel={() => setShowForm(false)}
              />
            ) : selectedTicket ? (
              <TicketDetails
                ticket={selectedTicket}
                onUpdate={updateTicket}
                onDelete={deleteTicket}
                onClose={() => setSelectedTicket(null)}
              />
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🎫</div>
                <h3>No Ticket Selected</h3>
                <p>Select a ticket from the list or create a new one</p>
                <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                  Create New Ticket
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
