import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EventAPI from '../eventapi';

const Event = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await EventAPI.getAlumniEvents();
        setEvents(response.data);
      } catch (err) {
        console.error('Failed to fetch events:', err);
        if (err.response?.status === 401) {
          setError('Please login to view events');
          navigate('/login');
        } else {
          setError('Failed to load events. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [navigate]);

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
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Upcoming Events</h1>
      </div>
      <div class="p-4">
  <a href="/userdash/:studentId">
    <button class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition duration-200">
      Your Dashboard
    </button>
  </a>
</div>

      <div style={styles.eventsContainer}>
        {events.length > 0 ? (
          <div style={styles.cardContainer}>
            {events.map(event => (
              <div key={event.id} style={styles.eventCard}>
                <div style={styles.cardHeader}>
                  <h2 style={styles.cardTitle}>{event.title}</h2>
                  <span style={styles.cardPrice}>{event.price} BDT</span>
                </div>
                <p style={styles.cardDescription}>{event.description}</p>
                
                <div style={styles.cardDetails}>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Event Date:</span>
                    <span>{formatDate(event.event_date)}</span>
                  </div>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Deadline:</span>
                    <span>{formatDate(event.registration_deadline)}</span>
                  </div>
                </div>

                {(event.allowed_departments || event.allowed_batches || event.allowed_districts || event.allowed_upazilas) && (
                  <div style={styles.restrictions}>
                    <h4 style={styles.restrictionsTitle}>Eligibility:</h4>
                    {event.allowed_departments && (
                      <div style={styles.restrictionItem}>
                        <span>Departments: </span>
                        {event.allowed_departments.join(', ')}
                      </div>
                    )}
                    {event.allowed_batches && (
                      <div style={styles.restrictionItem}>
                        <span>Batches: </span>
                        {event.allowed_batches.join(', ')}
                      </div>
                    )}
                    {event.allowed_districts && (
                      <div style={styles.restrictionItem}>
                        <span>Districts: </span>
                        {event.allowed_districts.join(', ')}
                      </div>
                    )}
                    {event.allowed_upazilas && (
                      <div style={styles.restrictionItem}>
                        <span>Upazilas: </span>
                        {event.allowed_upazilas.join(', ')}
                      </div>
                    )}
                  </div>
                )}

                <button 
                  style={styles.registerButton}
                  onClick={() => navigate(`/events/register/${event.id}`)}
                >
                  Register Now
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.noEvents}>No upcoming events found</div>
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
    marginBottom: '2rem',
    textAlign: 'center',
  },
  title: {
    fontSize: '2rem',
    color: '#2563eb',
    margin: 0,
  },
  eventsContainer: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },
  cardContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem',
  },
  eventCard: {
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '1.5rem',
    transition: 'transform 0.2s, box-shadow 0.2s',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1))',
    },
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    color: '#1e293b',
    margin: 0,
  },
  cardPrice: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.875rem',
    fontWeight: '500',
  },
  cardDescription: {
    color: '#475569',
    marginBottom: '1.5rem',
    lineHeight: '1.5',
  },
  cardDetails: {
    marginBottom: '1.5rem',
  },
  detailItem: {
    marginBottom: '0.5rem',
    display: 'flex',
    justifyContent: 'space-between',
  },
  detailLabel: {
    fontWeight: '600',
    color: '#334155',
  },
  restrictions: {
    backgroundColor: '#f8fafc',
    padding: '1rem',
    borderRadius: '6px',
    marginBottom: '1.5rem',
  },
  restrictionsTitle: {
    marginTop: 0,
    marginBottom: '0.5rem',
    fontSize: '0.875rem',
    color: '#334155',
  },
  restrictionItem: {
    fontSize: '0.875rem',
    marginBottom: '0.25rem',
    color: '#475569',
  },
  registerButton: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: '#1d4ed8',
    },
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
    padding: '0.6rem 1.2rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
  },
};

export default Event;