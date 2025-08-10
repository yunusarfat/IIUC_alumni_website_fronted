// import React, { useState } from "react";
// import "../style/herocss.css";

// const Hero = () => {
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <div className="relative h-screen w-full overflow-hidden bg-black">
//       {/* Enhanced Background Video with parallax effect */}
//       <div className="absolute inset-0 overflow-hidden">
//         <video
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="absolute w-full h-full object-cover opacity-70 animate-zoomSlow"
//         >
//           <source src="./iiuc-vid.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
        
//         {/* Animated gradient overlay */}
//         <div className={`absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/70 transition-all duration-1000 ${isHovered ? 'opacity-90' : 'opacity-70'}`}></div>
//       </div>

//       {/* Floating particles */}
//       <div className="absolute inset-0 overflow-hidden">
//         {[...Array(15)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full bg-amber-400/30"
//             style={{
//               width: `${Math.random() * 10 + 5}px`,
//               height: `${Math.random() * 10 + 5}px`,
//               top: `${Math.random() * 100}%`,
//               left: `${Math.random() * 100}%`,
//               animation: `float ${Math.random() * 15 + 10}s linear infinite`,
//               animationDelay: `${Math.random() * 5}s`,
//               transform: `scale(${Math.random() + 0.5})`
//             }}
//           />
//         ))}
//       </div>

//       {/* Text Content with enhanced animations */}
//       <div 
//         className="relative z-10 flex items-center justify-center h-full py-20"
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       >
//         <div className="text-white max-w-2xl space-y-8 px-6 py-10 backdrop-blur-md bg-white/5 rounded-xl border border-white/10 animate-fadeInUp hover:bg-white/10 hover:border-amber-400/30 transition-all duration-500 shadow-2xl hover:shadow-amber-500/20">
//           {/* Glowing text with stronger gradient */}
//           <h1 className="text-4xl md:text-5xl font-bold mx-16 bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 leading-tight [text-shadow:_0_2px_15px_rgba(245,158,11,0.4)]">
//             .     Welcome  Home  
//             <span className="inline-block ml-2 animate-wiggle">👋</span>
//           </h1>
          
//           {/* Animated paragraph with staggered lines */}
//           <div className="overflow-hidden">
//             <p className="text-xl md:text-2xl font-medium text-white/90 tracking-wide text-center leading-relaxed">
//               <span className="inline-block animate-textReveal">
//                 You once walked these grounds full of dreams,
//               </span>
//               <br />
//               <span className="inline-block animate-textReveal animation-delay-300">
//                 now return and inspire the next dreamers.
//               </span>
//             </p>
//           </div>

//           {/* Enhanced CTA button with glow effect */}
//           <div className="pt-6 flex justify-center">
//             <button className="relative px-10 py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-black font-semibold text-lg transition-all hover:scale-105 shadow-xl hover:shadow-amber-500/40 group overflow-hidden">
//               <span className="relative z-10 flex items-center">
//                 Explore Memories
//                 <svg 
//                   className="ml-2 h-5 w-5 transition-all duration-300 group-hover:translate-x-1" 
//                   fill="none" 
//                   viewBox="0 0 24 24" 
//                   stroke="currentColor"
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                 </svg>
//               </span>
//               <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></span>
//               <span className="absolute inset-0 border-2 border-amber-300/50 rounded-full scale-90 group-hover:scale-100 transition-transform duration-500"></span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
//         <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex justify-center">
//           <div className="w-1 h-2 bg-amber-400 rounded-full mt-2 animate-scrollPulse"></div>
//         </div>
//       </div>

//       {/* Add these animations to your herocss.css */}
//       <style jsx>{`
//         @keyframes float {
//           0% { transform: translateY(0) rotate(0deg); }
//           50% { transform: translateY(-50px) rotate(180deg); }
//           100% { transform: translateY(0) rotate(360deg); }
//         }
//         @keyframes wiggle {
//           0%, 100% { transform: rotate(-10deg); }
//           50% { transform: rotate(10deg); }
//         }
//         @keyframes scrollPulse {
//           0%, 100% { opacity: 1; transform: translateY(0); }
//           50% { opacity: 0.5; transform: translateY(5px); }
//         }
//         .animate-wiggle { animation: wiggle 2s ease-in-out infinite; }
//         .animate-scrollPulse { animation: scrollPulse 2s ease-in-out infinite; }
//         .animation-delay-300 { animation-delay: 0.3s; }
//       `}</style>
//     </div>
//   );
// };

// export default Hero;


import React from "react";
import "../style/herocss.css";
 
const Hero = () => {
  return (
    <section id="hero">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="hero-video">
        <source src="./iiuc-vids.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
 
      {/* Gradient Overlay */}
      <div className="hero-gradient"></div>
 
      {/* Text Content */}
      <div className="hero-content">
        <div className="hero-text-box">
          <h1 className="hero-title">WELCOME HOME</h1>
          <p className="hero-subtitle">
            You once walked these grounds full of dreams,
            <br />
            now return and inspire the next dreamers.
          </p>
          <div className="hero-button-container">
            <button className="hero-button">Explore Memories</button>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default Hero;