import React, { useState, useEffect } from "react";
import "./navbar.scss";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import Sidebar from "../sidebar/Sidebar";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const scrollHandler = () => {
    if (window.scrollY > 20) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", scrollHandler);
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <div className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="navbar_container">
        {/* Left: Logo */}
        <div className="navbar_left">
          <div className="logo" onClick={() => navigate("/")}>
            <span>AS.</span>
          </div>
        </div>

        {/* Right: Navigation Links (Desktop) + Hamburger (Mobile) */}
        <div className="navbar_right">
          {/* Navigation Links - Desktop only */}
          <div className="nav-links">
            <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
              Home
            </Link>
            <Link to="/work" className={`nav-link ${isActive("/work") ? "active" : ""}`}>
              Work
            </Link>
            <Link to="/skills" className={`nav-link ${isActive("/skills") ? "active" : ""}`}>
              Skills
            </Link>
            <Link to="/projects" className={`nav-link ${isActive("/projects") ? "active" : ""}`}>
              Projects
            </Link>
            
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? (
              <DarkModeOutlinedIcon className="theme-icon" />
            ) : (
              <LightModeOutlinedIcon className="theme-icon" />
            )}
          </button>

          {/* Hamburger - Mobile only */}
          <button
            type="button"
            className="hamburger"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-route-menu"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
          <Sidebar open={open} setOpen={setOpen} />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
