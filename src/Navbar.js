import React from 'react';
import './Navbar.css'; 
import EventPlannerLogo from "./logo.webp";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <img src={EventPlannerLogo} alt="Event Planner Logo" className="navbar__logo-img"></img>
        <span>EVENT PLANNER.</span>
      </div>
      <ul className="navbar__links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
      <button className="navbar__button">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;