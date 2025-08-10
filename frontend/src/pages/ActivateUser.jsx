import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import dashadmin from '../dashadmin';

const ActivateUser = () => {
  const navigate = useNavigate();
  const [inactiveUsers, setInactiveUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchInactiveUsers = async () => {
      try {
        const response = await dashadmin.get('/admin/alumni/inactive/');
        setInactiveUsers(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch inactive users:', err);
        setError(err.response?.data?.error || 'Failed to load inactive users');
        setLoading(false);
      }
    };

    fetchInactiveUsers();
  }, []);

  const handleActivateUser = async (studentId) => {
  try {
    console.log("Attempting to activate:", studentId);
    const response = await dashadmin.post(`/admin/alumni/${studentId}/activate/`);
    
    console.log("Activation response:", response.data);
    
    // Update UI after successful activation
    setInactiveUsers(inactiveUsers.filter(user => user.student_id !== studentId));
    setSuccessMsg(`User ${studentId} activated successfully!`);
    setTimeout(() => setSuccessMsg(''), 3000);
    
  } catch (err) {
    console.error('Full error object:', err);
    console.error('Error response data:', err.response?.data);
    
    setError(err.response?.data?.detail || 
            err.response?.data?.message || 
            'Activation failed. Please try again.');
  }
};

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/adminlogin');
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading inactive users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <h3 style={styles.errorText}>Error: {error}</h3>
        <button 
          style={styles.retryButton}
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
        <button 
          style={styles.logoutButton}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Activate Users</h1>
        <button 
          style={styles.headerButton}
          onClick={handleLogout}
        >
          Logout
        </button>
      </header>

      <main style={styles.main}>
        {successMsg && (
          <div style={styles.successMessage}>
            {successMsg}
          </div>
        )}

        <div style={styles.tableContainer}>
          {inactiveUsers.length > 0 ? (
            <table style={styles.userTable}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.tableHeader}>Student ID</th>
                  <th style={styles.tableHeader}>Name</th>
                  <th style={styles.tableHeader}>Email</th>
                  <th style={styles.tableHeader}>Department</th>
                  <th style={styles.tableHeader}>Batch</th>
                  <th style={styles.tableHeader}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inactiveUsers.map(user => (
                  <tr key={user.student_id} style={styles.tableRow}>
                    <td style={styles.tableCell}>{user.student_id}</td>
                    <td style={styles.tableCell}>{user.full_name || 'N/A'}</td>
                    <td style={styles.tableCell}>{user.email}</td>
                    <td style={styles.tableCell}>{user.department}</td>
                    <td style={styles.tableCell}>{user.batch}</td>
                    <td style={styles.tableCell}>
                      <button
                        style={styles.activateButton}
                        onClick={() => handleActivateUser(user.student_id)}
                      >
                        Activate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={styles.noUsersMessage}>
              No inactive users found. All users are active!
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// Modern CSS styles (same as before)
const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: '100vh',
    backgroundColor: '#f8fafc'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    backgroundColor: '#2563eb',
    color: 'white',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
  },
  headerTitle: {
    margin: '0',
    fontSize: '1.8rem',
    fontWeight: '600'
  },
  headerButton: {
    backgroundColor: '#1e40af',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1.2rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'background-color 0.2s'
  },
  main: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    overflowX: 'auto'
  },
  userTable: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  tableHeaderRow: {
    backgroundColor: '#f1f5f9'
  },
  tableHeader: {
    padding: '1rem',
    textAlign: 'left',
    fontWeight: '600',
    color: '#334155',
    borderBottom: '1px solid #e2e8f0'
  },
  tableRow: {
    borderBottom: '1px solid #e2e8f0',
    transition: 'background-color 0.2s'
  },
  tableRowHover: {
    backgroundColor: '#f8fafc'
  },
  tableCell: {
    padding: '1rem',
    color: '#475569'
  },
  activateButton: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.2s'
  },
  activateButtonHover: {
    backgroundColor: '#059669',
    transform: 'translateY(-1px)'
  },
  noUsersMessage: {
    padding: '2rem',
    textAlign: 'center',
    color: '#64748b'
  },
  successMessage: {
    padding: '1rem',
    marginBottom: '1.5rem',
    backgroundColor: '#d1fae5',
    color: '#065f46',
    borderRadius: '6px',
    textAlign: 'center'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    gap: '1rem'
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid #e2e8f0',
    borderTop: '5px solid #2563eb',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  errorContainer: {
    padding: '2rem',
    textAlign: 'center'
  },
  errorText: {
    color: '#dc2626',
    marginBottom: '1.5rem'
  },
  retryButton: {
    marginRight: '1rem',
    padding: '0.6rem 1.2rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none'
  },
  logoutButton: {
    marginRight: '1rem',
    padding: '0.6rem 1.2rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
    backgroundColor: 'white',
    color: '#2563eb',
    border: '1px solid #2563eb'
  }
};

export default ActivateUser;



