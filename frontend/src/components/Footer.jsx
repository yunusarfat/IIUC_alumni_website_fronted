// const Footer = () => {
//   return (
//     <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-12 relative overflow-hidden">
//       {/* Animated background elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-float"></div>
//         <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-float animation-delay-2000"></div>
//       </div>

//       <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
//         {/* About Section */}
//         <div className="transform hover:scale-105 transition-transform duration-300">
//           <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">About IIUC</h3>
//           <p className="text-gray-300 text-sm leading-relaxed">
//             International Islamic University Chittagong is committed to academic excellence and alumni growth through innovative programs and global networking opportunities.
//           </p>
//         </div>

//         {/* Links Section */}
//         <div className="transform hover:scale-105 transition-transform duration-300">
//           <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Quick Links</h3>
//           <ul className="space-y-3">
//             {[
//               { name: "IIUC Official Site", url: "https://www.iiuc.ac.bd/" },
//               { name: "Student Portal", url: "#" },
//               { name: "Library Resources", url: "#" },
//               { name: "Academic Calendar", url: "#" },
//             ].map((link, index) => (
//               <li key={index} className="group">
//                 <a 
//                   href={link.url} 
//                   target="_blank" 
//                   rel="noreferrer"
//                   className="text-gray-300 hover:text-white text-sm flex items-center transition-all duration-300"
//                 >
//                   <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 group-hover:w-3 transition-all duration-300"></span>
//                   {link.name}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Social Media Section */}
//         <div>
//           <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Connect With Us</h3>
//           <div className="flex space-x-4 mb-6">
//             {[
//               { icon: "linkedin.svg", name: "LinkedIn" },
//               { icon: "facebook.svg", name: "Facebook" },
//               { icon: "youtube.svg", name: "YouTube" },
//               { icon: "twitter.svg", name: "Twitter" },
//             ].map((social, index) => (
//               <a 
//                 key={index} 
//                 href="#" 
//                 className="w-10 h-10 bg-gray-700 hover:bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30"
//               >
//                 <img 
//                   src={`/${social.icon}`} 
//                   alt={social.name} 
//                   className="w-5 h-5 filter brightness-0 invert" 
//                 />
//               </a>
//             ))}
//           </div>
          
//           <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50 backdrop-blur-sm">
//             <h4 className="text-sm font-semibold mb-2 text-cyan-400">Subscribe to Newsletter</h4>
//             <div className="flex">
//               <input 
//                 type="email" 
//                 placeholder="Your email" 
//                 className="flex-grow px-3 py-2 text-sm bg-gray-700 text-white rounded-l-lg focus:outline-none focus:ring-1 focus:ring-cyan-400" 
//               />
//               <button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 px-4 py-2 text-sm rounded-r-lg font-medium transition-all duration-300">
//                 Join
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Copyright */}
//       <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-gray-700/50 relative z-10">
//         <p className="text-center text-sm text-gray-400">
//           &copy; {new Date().getFullYear()} IIUC Alumni. All rights reserved. | 
//           <a href="#" className="hover:text-cyan-400 ml-1">Privacy Policy</a> | 
//           <a href="#" className="hover:text-cyan-400 ml-1">Terms of Service</a>
//         </p>
//       </div>

//       {/* Animation styles */}
//       <style jsx>{`
//         @keyframes float {
//           0% { transform: translateY(0) rotate(0deg); }
//           50% { transform: translateY(-20px) rotate(5deg); }
//           100% { transform: translateY(0) rotate(0deg); }
//         }
//         .animate-float {
//           animation: float 8s ease-in-out infinite;
//         }
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
//       `}</style>
//     </footer>
//   );
// };

// export default Footer;



import React from "react";
import "../style/footer.css";
 
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section about">
          <h3>About IIUC</h3>
          <p>
            International Islamic University Chittagong is committed to academic
            excellence and alumni growth.
          </p>
        </div>
 
        <div className="footer-section links">
          <h3>Useful Links</h3>
          <ul>
            <li><a href="https://www.iiuc.ac.bd/" target="_blank" rel="noreferrer">IIUC Official Site</a></li>
            <li><a href="https://www.iiuc.ac.bd/login">Student Portal</a></li>
            <li><a href="https://library.iiuc.ac.bd/">Library</a></li>
          </ul>
        </div>
 
        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <ul>
            <li><a href="https://www.iiuc.ac.bd/" target="_blank" rel="noreferrer">IIUC Official Site</a></li>
            <li><a href="https://www.iiuc.ac.bd/login">Student Portal</a></li>
            <li><a href="https://library.iiuc.ac.bd/">Library</a></li>
            <ul>
            <li><a href="/adminlogin" >Admin Login</a></li>
            <li><a href="/adminregister">Admin Register</a></li>
          
          </ul>
          </ul>
           
          </div>
        </div>
      </div>
      <p className="footer-copy">&copy; 2025 IIUC Alumni. All rights reserved.</p>
    </footer>
  );
};
 
export default Footer;