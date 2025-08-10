import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EventAPI from '../eventapi';

const CheckEvent = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await EventAPI.getEvents();
        setEvents(response.data);  // response.data থেকে array আসা উচিত
      } catch (err) {
        console.error('Failed to fetch events:', err);
        if (err.response?.status === 403) {
          setError('Admin access denied. Only admins can view events.');
        } else {
          setError('Failed to load events. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <h3 style={styles.errorText}>{error}</h3>
        <button 
          style={styles.button}
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
        <button 
          style={styles.button}
          onClick={() => navigate('/admindash')}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Event List</h1>
        <button 
          style={styles.backButton}
          onClick={() => navigate('/admindash')}
        >
          Back to Dashboard
        </button>
      </div>

      <div style={styles.eventsContainer}>
        {events.length > 0 ? (
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeaderRow}>
                <th style={styles.tableHeader}>Title</th>
                <th style={styles.tableHeader}>Description</th>
                <th style={styles.tableHeader}>Event Date</th>
                <th style={styles.tableHeader}>Registration Deadline</th>
                <th style={styles.tableHeader}>Price</th>
              </tr>
            </thead>
            <tbody>
              {events.map(event => (
                <tr key={event.id} style={styles.tableRow}>
                  <td style={styles.tableCell}>{event.title}</td>
                  <td style={styles.tableCell}>{event.description}</td>
                  <td style={styles.tableCell}>{formatDate(event.event_date)}</td>
                  <td style={styles.tableCell}>{formatDate(event.registration_deadline)}</td>
                  <td style={styles.tableCell}>{event.price} BDT</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={styles.noEvents}>No events found</div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2rem',
    color: '#2563eb',
    margin: 0,
  },
  backButton: {
    backgroundColor: '#e2e8f0',
    color: '#1e293b',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  },
  eventsContainer: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.9rem',
  },
  tableHeaderRow: {
    backgroundColor: '#f1f5f9',
    textAlign: 'left',
  },
  tableHeader: {
    padding: '1rem',
    fontWeight: '600',
    color: '#334155',
    borderBottom: '1px solid #e2e8f0',
  },
  tableRow: {
    borderBottom: '1px solid #e2e8f0',
  },
  tableCell: {
    padding: '1rem',
    color: '#475569',
    verticalAlign: 'top',
  },
  noEvents: {
    padding: '2rem',
    textAlign: 'center',
    color: '#64748b',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    gap: '1rem',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid #e2e8f0',
    borderTop: '5px solid #2563eb',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  errorContainer: {
    padding: '2rem',
    textAlign: 'center',
  },
  errorText: {
    color: '#dc2626',
    marginBottom: '1.5rem',
  },
  button: {
    margin: '0 0.5rem',
    padding: '0.6rem 1.2rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
  },
};

export default CheckEvent;