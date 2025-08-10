// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Join = () => {
//   const [isHovered, setIsHovered] = useState(false);
//   const navigate = useNavigate();
//   const memberCount = 15_327; // Static impressive number

//   const handleJoinClick = () => {
//     navigate('/login'); // Redirect to login page
//   };

//   return (
//     <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
//       {/* Animated background elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className={`absolute -top-20 -left-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 transition-all duration-1000 ${isHovered ? 'transform scale-125' : ''}`}></div>
//         <div className={`absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 transition-all duration-1000 ${isHovered ? 'transform scale-125' : ''}`}></div>
        
//         {/* Animated sparkles */}
//         {[...Array(12)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full bg-white/20"
//             style={{
//               width: `${Math.random() * 6 + 2}px`,
//               height: `${Math.random() * 6 + 2}px`,
//               top: `${Math.random() * 100}%`,
//               left: `${Math.random() * 100}%`,
//               animation: `sparkle ${Math.random() * 4 + 2}s ease-in-out infinite`,
//               animationDelay: `${Math.random() * 2}s`,
//               opacity: 0
//             }}
//           />
//         ))}
//       </div>

//       <div className="relative max-w-4xl mx-auto text-center">
//         {/* Animated badge with pulse effect */}
//         <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-pulse hover:animate-none hover:bg-white/20 transition-colors">
//           <span className="h-2 w-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
//           <span className="text-white/90 font-medium text-sm">
//             1,200+ Alumni Joined This Week
//           </span>
//         </div>

//         {/* Gradient heading with text shadow */}
//         <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent [text-shadow:_0_2px_8px_rgba(0,0,0,0.3)]">
//           Join Our Global Network
//         </h2>

//         {/* Member count with animated underline */}
//         <div className="relative flex  mb-10 group">
//           <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
//             Connect with <span className="font-bold text-white">{memberCount.toLocaleString()}+</span> IIUC graduates worldwide.
//           </p>
//           <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-500"></div>
//         </div>

//         {/* Animated CTA button */}
//         <div 
//           className="inline-block transform hover:scale-105 transition-transform duration-300"
//           onMouseEnter={() => setIsHovered(true)}
//           onMouseLeave={() => setIsHovered(false)}
//           onClick={handleJoinClick}
//         >
//           <button
//             className="relative inline-flex items-center px-10 py-5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-xl md:text-2xl overflow-hidden group cursor-pointer"
//           >
//             <span className="relative z-10 flex items-center">
//               Join Now
//               <svg 
//                 className="ml-3 h-6 w-6 transition-all duration-300 group-hover:translate-x-2" 
//                 fill="none" 
//                 viewBox="0 0 24 24" 
//                 stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//               </svg>
//             </span>
//             <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
//             <span className="absolute inset-0 border-2 border-white/30 rounded-xl scale-90 group-hover:scale-100 transition-transform duration-500"></span>
//             <span className="absolute -inset-2 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 group-hover:inset-0 transition-all duration-300"></span>
//           </button>
//         </div>

//         {/* Floating dots decoration with animation */}
//         <div className="mt-20 flex justify-center space-x-4">
//           {[...Array(7)].map((_, i) => (
//             <div 
//               key={i}
//               className="w-4 h-4 bg-white/30 rounded-full backdrop-blur-sm"
//               style={{
//                 animation: `float ${Math.random() * 3 + 2}s ease-in-out infinite`,
//                 animationDelay: `${i * 0.5}s`,
//                 transform: `translateY(${Math.random() * 20 - 10}px)`
//               }}
//             ></div>
//           ))}
//         </div>
//       </div>

//       {/* Animation styles */}
//       <style jsx>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0) rotate(0deg); }
//           50% { transform: translateY(-15px) rotate(5deg); }
//         }
//         @keyframes sparkle {
//           0% { transform: scale(0); opacity: 0; }
//           50% { transform: scale(1); opacity: 1; }
//           100% { transform: scale(0); opacity: 0; }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Join;


import { useState } from "react";
import "../style/joins.css";
 
const Join = () => {
  const [isHovered, setIsHovered] = useState(false);
  const graduatesCount = Math.floor(Math.random() * 5000) + 10000;
 
  return (
    <section
      className={`join-network-section ${isHovered ? "hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background gradient & pattern overlay */}
      <div className="background-gradient">
        <div className="background-pattern"></div>
      </div>
 
      <div className="join-network-content">
        {/* Badge */}
        <div className="badge">
          <span className="badge-pulse"></span>
          <span className="badge-text">1,200+ Alumni Joined This Week</span>
        </div>
 
        {/* Title */}
        <h2 className="join-network-title">Join Network</h2>
 
        {/* Subtitle */}
        <p className="join-network-subtitle">
          Connect with {graduatesCount}+ IIUC graduates worldwide. Unlock exclusive
          opportunities, mentorship, and lifelong connections.
        </p>
 
        {/* Join Now button */}
        <a href="/register" className="join-network-button">
          <span className="button-text">Join Now</span>
          <span className="button-hover-bg"></span>
        </a>
      </div>
    </section>
  );
};
 
export default Join;

