import React from "react";
import "./Header.css";


const Header = ({ title, subtitle }) => {
  return (
    <div className="layout-header">
      <div className="header-content">
        <h1 className="header-title">
          {title}
        </h1>

        {/* Show subtitle ONLY if provided */}
        {subtitle && (
          <p className="header-subtitle">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default Header;
