// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import dashadmin from '../dashadmin';

// const AdminDash = () => {
//   const navigate = useNavigate();
//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const response = await dashadmin.get('/admin/dashboard/');
//         setDashboardData(response.data);
//         setLoading(false);
//       } catch (err) {
//         console.error('Failed to load dashboard:', err);
//         setError(err.response?.data?.error || 'Admin access denied');
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('access_token');
//     localStorage.removeItem('refresh_token');
//     setTimeout(() => {
//   navigate("/admindash");
// }, 100);
//   };

//   if (loading) {
//     return <div>Loading admin dashboard...</div>;
//   }

//   if (error) {
//     return (
//       <div>
//         <h3>Error: {error}</h3>
//         <button onClick={() => window.location.reload()}>Retry</button>
//         <button onClick={handleLogout}>Login Again</button>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <header>
//         <h1>Admin Dashboard</h1>
//         <button onClick={handleLogout}>Logout</button>
//       </header>

//       <main>
//         {dashboardData && (
//           <div className="stats-container">
//             <div className="stat-card">
//               <h3>Total Alumni</h3>
//               <p>{dashboardData.total_alumni}</p>
//             </div>
//             <div className="stat-card">
//               <h3>Active Alumni</h3>
//               <p>{dashboardData.active_alumni}</p>
//             </div>
//             <div className="stat-card">
//               <h3>Inactive Alumni</h3>
//               <p>{dashboardData.inactive_alumni}</p>
//             </div>
//             <div className="stat-card">
//               <h3>Admin Users</h3>
//               <p>{dashboardData.total_admin_users}</p>
//             </div>
//           </div>
//         )}

//         <div className="admin-actions">
//           <button onClick={() => navigate('/activateuser')}>
//             Activate User
//           </button>
//           <button onClick={() => navigate('/createevent')}>
//             Create Event
//           </button>
//           <button onClick={() => navigate('/checkevent')}>
//             Check Events
//           </button>
          
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AdminDash;




import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import dashadmin from '../dashadmin';

const AdminDash = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await dashadmin.get('/admin/dashboard/');
        setDashboardData(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load dashboard:', err);
        setError(err.response?.data?.error || 'Admin access denied');
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setTimeout(() => {
      navigate("/admindash");
    }, 100);
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading admin dashboard...</p>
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
          style={styles.loginButton}
          onClick={handleLogout}
        >
          Login Again
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Admin Dashboard</h1>
        <button 
          style={styles.logoutButton}
          onClick={handleLogout}
        >
          Logout
        </button>
      </header>

      <main style={styles.main}>
        {dashboardData && (
          <div style={styles.statsContainer}>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Total Alumni</h3>
              <p style={styles.statValue}>{dashboardData.total_alumni}</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Active Alumni</h3>
              <p style={styles.statValue}>{dashboardData.active_alumni}</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Inactive Alumni</h3>
              <p style={styles.statValue}>{dashboardData.inactive_alumni}</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statTitle}>Admin Users</h3>
              <p style={styles.statValue}>{dashboardData.total_admin_users}</p>
            </div>
          </div>
        )}

        <div style={styles.adminActions}>
          <button 
            style={styles.actionButton}
            onClick={() => navigate('/activateuser')}
          >
            Activate User
          </button>
          <button 
            style={styles.actionButton}
            onClick={() => navigate('/createevent')}
          >
            Create Event
          </button>
          <button 
            style={styles.actionButton}
            onClick={() => navigate('/checkevent')}
          >
            Check Events
          </button>
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #e0f7fa 10%, #b2ebf2 40%, #80deea 90%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    background: 'linear-gradient(to right, #00897b, #00695c)',
    color: 'white',
    padding: '1.5rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
  headerTitle: {
    margin: 0,
    fontSize: '2rem',
    fontWeight: '600',
    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)',
  },
  logoutButton: {
    background: 'transparent',
    color: 'white',
    border: '2px solid white',
    padding: '0.5rem 1.5rem',
    borderRadius: '30px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    ':hover': {
      background: 'rgba(255, 255, 255, 0.2)',
    },
  },
  main: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  statCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 6px 15px rgba(0, 150, 136, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    textAlign: 'center',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 20px rgba(0, 150, 136, 0.2)',
    },
  },
  statTitle: {
    color: '#00796b',
    marginTop: 0,
    marginBottom: '0.5rem',
    fontSize: '1.1rem',
    fontWeight: '500',
  },
  statValue: {
    color: '#004d40',
    margin: 0,
    fontSize: '2.2rem',
    fontWeight: '700',
  },
  adminActions: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  actionButton: {
    background: 'linear-gradient(to right, #009688, #00796b)',
    color: 'white',
    border: 'none',
    padding: '0.8rem 1.8rem',
    borderRadius: '30px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    minWidth: '180px',
    boxShadow: '0 4px 8px rgba(0, 150, 136, 0.3)',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 12px rgba(0, 150, 136, 0.4)',
      background: 'linear-gradient(to right, #00796b, #00695c)',
    },
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 50%, #80deea 100%)',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid rgba(0, 150, 136, 0.2)',
    borderTop: '5px solid #00796b',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '1rem',
    color: '#00695c',
    fontSize: '1.2rem',
  },
  errorContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 50%, #80deea 100%)',
    padding: '2rem',
    textAlign: 'center',
  },
  errorText: {
    color: '#c62828',
    marginBottom: '1.5rem',
    fontSize: '1.2rem',
  },
  retryButton: {
    background: '#00796b',
    color: 'white',
    border: 'none',
    padding: '0.6rem 1.5rem',
    borderRadius: '30px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    marginRight: '1rem',
    transition: 'all 0.3s ease',
    ':hover': {
      background: '#00695c',
      transform: 'translateY(-2px)',
    },
  },
  loginButton: {
    background: 'transparent',
    color: '#00796b',
    border: '2px solid #00796b',
    padding: '0.6rem 1.5rem',
    borderRadius: '30px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    ':hover': {
      background: 'rgba(0, 121, 107, 0.1)',
      transform: 'translateY(-2px)',
    },
  },
};

export default AdminDash;