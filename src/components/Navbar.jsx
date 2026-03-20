import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom"; // Add this import

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [dark, setDark] = useState(false);
  const location = useLocation(); // Get current route

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setDark(savedTheme === 'dark');
    }
  }, []);

  // Handle theme changes
  useEffect(() => {
    document.body.className = dark ? "bg-dark text-light" : "bg-light";
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Update active link based on current route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/home') setActive('Home');
    else if (path === '/about') setActive('About');
    else if (path === '/projects') setActive('Projects');
    else if (path === '/skills') setActive('Skills');
    else if (path === '/contact') setActive('Contact');
  }, [location]);

  const menu = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${
        dark ? "navbar-dark bg-dark" : "navbar-light bg-white"
      }`}
      style={{
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        transition: "background-color 0.3s ease",
      }}
    >
      <div className="container py-2">
        {/* Logo - Link to home */}
        <Link className="navbar-brand d-flex align-items-center fw-bold" to="/">
          <span
            className="d-flex align-items-center justify-content-center text-white me-2"
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
            }}
          >
            P
          </span>
          Portfolio
        </Link>

        {/* Toggle Button for Mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioNav"
          aria-controls="portfolioNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Menu */}
        <div className="collapse navbar-collapse" id="portfolioNav">
          <ul className="navbar-nav mx-auto gap-lg-4 text-center">
            {menu.map((item) => (
              <li key={item} className="nav-item">
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className={`nav-link fw-medium ${
                    active === item ? "active" : ""
                  }`}
                  style={{
                    color: active === item ? "#ff00fb" : dark ? "#fff" : "#000",
                    borderBottom: active === item ? "2px solid #ff00fb" : "none",
                    paddingBottom: "0.5rem",
                    transition: "color 0.3s ease, border-bottom 0.3s ease",
                  }}
                  onClick={() => {
                    setActive(item);
                    // Close mobile menu after clicking
                    const navbarCollapse = document.getElementById('portfolioNav');
                    if (navbarCollapse.classList.contains('show')) {
                      navbarCollapse.classList.remove('show');
                    }
                  }}
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Buttons */}
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-sm"
              style={{
                borderRadius: "999px",
                border: "none",
                outline: "none",
                width: "40px",
                height: "40px",
                fontSize: "1.2rem",
                backgroundColor: dark ? "#333" : "#f0f0f0",
                color: dark ? "#ff0" : "#333",
                transition: "all 0.3s ease",
              }}
              onClick={() => setDark(!dark)}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? "☀️" : "🌙"}
            </button>

            <Link
              to="/contact"
              className="btn text-white px-4"
              style={{
                borderRadius: "999px",
                background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
                border: "none",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "scale(1.05)";
                e.target.style.boxShadow = "0 5px 15px rgba(255,0,251,0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = "none";
              }}
            >
              Hire Me
            </Link>
          </div>
        </div>
      </div>

      {/* Smooth Scroll Styles */}
      <style>
        {`
          html {
            scroll-behavior: smooth;
            scroll-padding-top: 80px;
          }

          .nav-link.active {
            color: #ff00fb !important;
          }

          ::-webkit-scrollbar {
            width: 10px;
          }

          ::-webkit-scrollbar-track {
            background: ${dark ? '#333' : '#f1f1f1'};
          }

          ::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #00c8ff, #ff00fb);
            border-radius: 5px;
          }

          ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #ff00fb, #00c8ff);
          }

          .navbar {
            transition: background-color 0.3s ease, box-shadow 0.3s ease;
          }

          .navbar-brand {
            transition: color 0.3s ease;
          }

          .navbar-brand span {
            transition: transform 0.3s ease;
          }

          .navbar-brand:hover span {
            transform: scale(1.1);
          }

          @media (max-width: 991px) {
            .navbar-collapse {
              padding: 1rem 0;
            }
            
            .nav-item {
              margin: 0.5rem 0;
            }
            
            .d-flex.gap-3 {
              justify-content: center;
              margin-top: 1rem;
            }
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;