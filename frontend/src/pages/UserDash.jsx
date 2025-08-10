import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import dashapi from '../dashapi';

const UserDash = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [alumniData, setAlumniData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlumniData = async () => {
      try {
        const response = await dashapi.get('dashboard/');
        setAlumniData(response.data);
      } catch (err) {
        console.error('[UserDash] Fetch error:', {
          message: err.message, 
          status: err.response?.status,
          data: err.response?.data
        });

        if (err.response?.status === 403) {
          setError("Your session has expired. Redirecting to login...");
          setTimeout(() => navigate('/login'), 2000);
        } else {
          setError(err.response?.data?.detail || 
                  err.message || 
                  "Failed to load alumni data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAlumniData();
  }, [studentId, navigate]);

  // Function to handle Cloudinary image URL
  const getOptimizedImageUrl = (url) => {
    if (!url) return null;
    
    if (url.includes('res.cloudinary.com') && url.includes('upload/')) {
      if (!url.includes('w_') && !url.includes('h_')) {
        return url.replace('/upload/', '/upload/w_300,h_300,c_fill/');
      }
      return url;
    }
    
    if (url.includes('res.cloudinary.com')) {
      return url.replace('/upload/', '/upload/w_300,h_300,c_fill/');
    }
    
    return url;
  };

  // Logout function
  const handleLogout = () => {
    // Clear tokens from localStorage
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('student_id');
    
    // Redirect to login page
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto mt-8">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-sm">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const optimizedImageUrl = getOptimizedImageUrl(alumniData?.image_url);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white shadow-xl rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
          {/* Profile Header */}
          <div className="px-6 py-8 bg-gradient-to-r from-indigo-600 to-purple-700 relative">
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={() => navigate(`/useredit/${studentId}`)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-indigo-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
              >
                Edit Profile
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
              >
                Logout
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              {optimizedImageUrl && (
                <div className="relative group">
                  <img
                    className="h-24 w-24 sm:h-32 sm:w-32 rounded-full border-4 border-white shadow-md object-cover transition-transform duration-300 group-hover:scale-105"
                    src={optimizedImageUrl}
                    alt="Profile"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = 'https://via.placeholder.com/150?text=No+Image';
                    }}
                  />
                  <div className="absolute inset-0 rounded-full border-4 border-white opacity-0 group-hover:opacity-30 bg-indigo-900 transition-opacity duration-300"></div>
                </div>
              )}
              
              <div className="text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">
                  {alumniData?.full_name || 'N/A'}
                </h1>
                <p className="mt-1 text-indigo-100">
                  {studentId}
                </p>
                <p className="mt-1 text-indigo-100">
                  {alumniData?.batch || 'N/A'} Batch
                </p>
              </div>
            </div>
          </div>

          {/* Rest of your component remains the same */}
          <div className="px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Personal Information */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 border-gray-200">
                  Personal Information
                </h2>
                
                <div className="space-y-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-500">Email</p>
                    <p className="mt-1 text-gray-900 break-all">
                      {alumniData?.email || 'N/A'}
                    </p>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-500">Department</p>
                    <p className="mt-1 text-gray-900">
                      {alumniData?.department || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Professional Information */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 border-gray-200">
                  Professional Information
                </h2>
                
                <div className="space-y-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-500">Current Workplace</p>
                    <p className="mt-1 text-gray-900">
                      {alumniData?.current_workplace || 'N/A'}
                    </p>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-500">Location</p>
                    <p className="mt-1 text-gray-900">
                      {alumniData?.district && alumniData?.upazila 
                        ? `${alumniData.upazila}, ${alumniData.district}`
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {alumniData?.bio && (
              <div className="mt-8">
                <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 border-gray-200">
                  About
                </h2>
                <p className="mt-4 p-3 bg-gray-50 rounded-lg text-gray-700 leading-relaxed">
                  {alumniData.bio}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDash;