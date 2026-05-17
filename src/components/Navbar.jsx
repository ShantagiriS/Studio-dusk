import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

import logo from "../snaps/StudioDusk-logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        {/* Logo */}
        <div className="logo-container">
          <img src={logo} alt="Logo" />

          <div className="logo">
            <h2>StudioDusk</h2>
            <span>ARCHITECTS</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav>
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/projects">PROJECTS</Link>
          <Link to="/gallery">GALLERY</Link>
        </nav>

        {/* Mobile Menu Icon */}
        <div className="menu-icon" onClick={() => setMenuOpen(true)}>
          ☰
        </div>
      </header>

      {/* Sidebar Overlay */}
      <div
        className={`sidebar-overlay ${menuOpen ? "show-overlay" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${menuOpen ? "show-sidebar" : ""}`}>
        {/* Close Button */}
        <div className="close-btn" onClick={() => setMenuOpen(false)}>
          ✕
        </div>

        {/* Sidebar Links */}
        <Link to="/" onClick={() => setMenuOpen(false)}>
          HOME
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)}>
          ABOUT
        </Link>

        <Link to="/projects" onClick={() => setMenuOpen(false)}>
          PROJECTS
        </Link>

        <Link to="/gallery" onClick={() => setMenuOpen(false)}>
          GALLERY
        </Link>
      </div>
    </>
  );
}
