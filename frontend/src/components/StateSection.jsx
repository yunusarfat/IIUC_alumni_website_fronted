import React from "react";
import "../style/statssection.css";
 
const StatsSection = () => {
  return (
    <section className="stats-section" aria-label="University statistics">
      <div className="stats-container">
        {/* Degrees Offered */}
<div className="stat-item separator">          <img
            src="/images/user.jpg"
            alt=""
            aria-hidden="true"
            className="stat-icon"
          />
          <div className="stat-number">25+</div>
          <div className="stat-label">DEGREES OFFERED</div>
        </div>
 
        {/* Graduate Students */}
        <div className="stat-item separator">
          <img
            src="/images/social-care.jpg"
            alt=""
            aria-hidden="true"
            className="stat-icon"
          />
          <div className="stat-number">47,000+</div>
          <div className="stat-label">GRADUATE STUDENTS</div>
        </div>
 
        {/* Regular Faculty */}
<div className="stat-item separator">          <img
            src="/images/abstract-shape.jpg"
            alt=""
            aria-hidden="true"
            className="stat-icon"
          />
          <div className="stat-number">317+</div>
          <div className="stat-label">
            <span className="highlight">REGULAR FACULTY</span>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default StatsSection;
 