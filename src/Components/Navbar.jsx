import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <div className="nav-container">

        {/* Logo */}
        <NavLink to="/" className="logo" onClick={closeMenu}>

          <div className="logo-icon">
            🪷
          </div>

          <div className="logo-text">
            <h2>Radha Krishna</h2>
            <span>Gokul Mandir</span>
          </div>

        </NavLink>


        {/* Desktop Menu */}
        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>

          <NavLink
            to="/"
            className="nav-link"
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className="nav-link"
            onClick={closeMenu}
          >
            About Us
          </NavLink>

          <NavLink
            to="/darshan"
            className="nav-link"
            onClick={closeMenu}
          >
            Darshan
          </NavLink>

          <NavLink
            to="/events"
            className="nav-link"
            onClick={closeMenu}
          >
            Events
          </NavLink>

          <NavLink
            to="/aarti"
            className="nav-link"
            onClick={closeMenu}
          >
            Aarti
          </NavLink>

          <NavLink
            to="/gallery"
            className="nav-link"
            onClick={closeMenu}
          >
            Gallery
          </NavLink>

          <NavLink
            to="/donation"
            className="nav-link"
            onClick={closeMenu}
          >
            Donation
          </NavLink>

          <NavLink
            to="/prashad"
            className="nav-link"
            onClick={closeMenu}
          >
            Prashad
          </NavLink>

          <NavLink
            to="/darshanRules"
            className="nav-link"
            onClick={closeMenu}
          >
            Notice
          </NavLink>

          <NavLink
            to="/contact"
            className="nav-link"
            onClick={closeMenu}
          >
            Contact Us
          </NavLink>

          <NavLink
            to="/location"
            className="nav-link"
            onClick={closeMenu}
          >
            Location
          </NavLink>

        </nav>


        {/* Mobile Menu Button */}
        <button
          className={`menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >

          <span></span>
          <span></span>
          <span></span>

        </button>

      </div>

    </header>
  );
}

export default Navbar;