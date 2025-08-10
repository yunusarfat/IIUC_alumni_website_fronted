import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // or 'next/router' if using Next.js

const Event = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
// Mock data for development
useEffect(() => {
  setEvents([
    {
      id: 1,
      title: "Annual Alumni Meet 2025",
      description: "Reunite with your classmates...",
      image: "/images/tech1.jpeg",
      date: "January 20, 2025",
      link: "/events/annual-meet",
      category: "Reunion"
    }
  ]);
  setLoading(false);
}, []);
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get('https://your-api.com/api/events');
        setEvents(response.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleEventClick = (eventId, link) => {
    // Track the view in your analytics if needed
    axios.post(`https://your-api.com/api/events/${eventId}/view`);
    
    // Navigate to the event link (could be external or internal)
    if (link.startsWith('http')) {
      window.open(link, '_blank');
    } else {
      navigate(link);
    }
  };

  if (loading) return (
    <div className="text-center py-12">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
      <p className="mt-2">Loading events...</p>
    </div>
  );

  if (error) return (
    <div className="text-center py-12 text-red-500">
      Error: {error}
    </div>
  );

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold mb-8 text-center">Upcoming Events</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div 
              key={event.id}
              onClick={() => handleEventClick(event.id, event.link)}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={event.image || '/images/event-default.jpg'} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <span className="text-white font-medium">{event.date}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <div className="flex justify-between items-center">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                    {event.category || 'General'}
                  </span>
                  <button 
                    className="text-blue-600 hover:text-blue-800 font-medium"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEventClick(event.id, event.link);
                    }}
                  >
                    Join Event →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Event;