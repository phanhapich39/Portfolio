import React, { useState, useContext } from "react";
import profilePic from "../images/logo-togi.jpg";

// You can create a ThemeContext later to share dark mode state
// For now, let's assume we're using the same dark mode logic

const About = () => {
  const [activeTab, setActiveTab] = useState("skills");
  const [expandedCard, setExpandedCard] = useState(null);

  // Assume dark mode state - you can connect this to your Navbar's theme later
  const [darkMode, setDarkMode] = useState(false);

  const skills = [
    { name: "HTML", value: 90, color: "#e34c26", icon: "🌐" },
    { name: "CSS", value: 85, color: "#264de4", icon: "🎨" },
    { name: "React", value: 95, color: "#00c8ff", icon: "⚛️" },
    { name: "JavaScript", value: 90, color: "#f7df1e", icon: "📜" },
    { name: "Bootstrap", value: 80, color: "#563d7c", icon: "🅱️" },
    { name: "Laravel", value: 90, color: "#ff8772", icon: "🔥" },
    { name: "UI/UX Design", value: 80, color: "#ff00fb", icon: "✨" },
  ];

  const experience = [
    { 
      role: "Frontend Developer", 
      company: "XYZ Company", 
      period: "2022 - Present",
      description: "Developing responsive web applications using React.js and modern CSS frameworks"
    },
    { 
      role: "Full Stack Developer", 
      company: "ABC Solutions", 
      period: "2020 - 2022",
      description: "Built and maintained full-stack applications with Laravel and React"
    },
    { 
      role: "Web Developer Intern", 
      company: "Tech Startup", 
      period: "2019 - 2020",
      description: "Assisted in developing landing pages and learning modern web technologies"
    },
    { 
      role: "Backend Developer", 
      company: "Freelance", 
      period: "2018 - 2019",
      description: "Worked on various API development projects for small businesses"
    },
  ];

  const education = [
    { 
      degree: "B.Sc Computer Science", 
      school: "Royal University of Phnom Penh", 
      period: "2016 - 2020",
      description: "Graduated with honors, specialized in web technologies"
    },
    { 
      degree: "Frontend Web Development", 
      school: "FreeCodeCamp", 
      period: "2021",
      description: "Completed 1000+ hours of coding challenges and projects"
    },
    { 
      degree: "UI/UX Design Fundamentals", 
      school: "Coursera", 
      period: "2021",
      description: "Learned design principles and user-centered design"
    },
    { 
      degree: "Full Stack Development", 
      school: "Udemy", 
      period: "2022",
      description: "Comprehensive course covering MERN stack development"
    },
  ];

  // Dynamic styles based on dark mode
  const sectionStyle = {
    backgroundColor: darkMode ? "#1a1a1a" : "#f5f5f5",
    transition: "background-color 0.3s ease",
  };

  const cardStyle = {
    background: darkMode ? "#2d2d2d" : "#e3e6ff",
    color: darkMode ? "#fff" : "#000",
    transition: "all 0.3s ease",
    borderRadius: "20px",
  };

  const whiteCardStyle = {
    background: darkMode ? "#2d2d2d" : "#fff",
    color: darkMode ? "#fff" : "#000",
    transition: "all 0.3s ease",
    borderRadius: "20px",
    border: darkMode ? "1px solid #444" : "none",
  };

  const textMutedStyle = {
    color: darkMode ? "#aaa" : "#6c757d",
  };

  return (
    <section className="py-5" style={sectionStyle} id="about">
      <div className="container">
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 
            className="display-5 fw-bold"
            style={{ color: darkMode ? "#fff" : "#000" }}
          >
            About <span style={{ 
              background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Me</span>
          </h2>
          <p style={textMutedStyle}>Get to know who I am and what I do</p>
        </div>

        <div className="row g-4">
          {/* Left Profile Card */}
          <div className="col-lg-4">
            <div className="p-4 text-center h-100" style={cardStyle}>
              <div className="position-relative d-inline-block">
                <img
                  src={profilePic}
                  alt="Profile"
                  className="img-fluid rounded-circle mb-3"
                  style={{ 
                    width: "150px", 
                    height: "150px",
                    objectFit: "cover",
                    border: "4px solid white",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                />
                <span 
                  className="position-absolute bottom-0 end-0 p-2 bg-success rounded-circle"
                  style={{ width: "20px", height: "20px", border: "3px solid white" }}
                  title="Available for work"
                ></span>
              </div>
              
              <h5 className="fw-bold mb-1">IN_PANHAPICH</h5>
              <p style={textMutedStyle}>Frontend Developer</p>

              {/* Social Links */}
              <div className="d-flex justify-content-center gap-2 mb-3">
                {["📘", "💼", "📱", "💻"].map((icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      width: "35px",
                      height: "35px",
                      borderRadius: "50%",
                      background: darkMode ? "#3d3d3d" : "#f0f0f0",
                      color: darkMode ? "#fff" : "#333",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "linear-gradient(135deg, #00c8ff, #ff00fb)";
                      e.target.style.color = "#fff";
                      e.target.style.transform = "translateY(-3px)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = darkMode ? "#3d3d3d" : "#f0f0f0";
                      e.target.style.color = darkMode ? "#fff" : "#333";
                      e.target.style.transform = "translateY(0)";
                    }}
                  >
                    {icon}
                  </a>
                ))}
              </div>

              {/* Personal Information */}
              <div className="text-start mt-3">
                <div className="row">
                  {[
                    { label: "Full Name:", value: "IN_PANHAPICH" },
                    { label: "Age:", value: "23 Years" },
                    { label: "Email:", value: "phanhapich39@email.com" },
                    { label: "Phone:", value: "+855 12 345 678" },
                    { label: "Location:", value: "Phnom Penh, Cambodia" },
                    { label: "Freelance:", value: "Available", highlight: true },
                  ].map((item, idx) => (
                    <div className="col-12 mb-2" key={idx}>
                      <div className="d-flex justify-content-between">
                        <strong style={{ color: darkMode ? "#ddd" : "#333" }}>
                          {item.label}
                        </strong>
                        <span style={item.highlight ? {
                          background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          fontWeight: "bold",
                        } : textMutedStyle}>
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="d-flex flex-column gap-2 mt-4">
                <a
                  href="#contact"
                  className="btn text-white"
                  style={{
                    borderRadius: "50px",
                    background: "linear-gradient(135deg,#00c8ff,#ff00fb)",
                    border: "none",
                    padding: "12px",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.02)";
                    e.target.style.boxShadow = "0 5px 15px rgba(255,0,251,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1)";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  Contact Me
                </a>
                <a
                  href="/resume.pdf"
                  className="btn"
                  style={{
                    borderRadius: "50px",
                    border: "2px solid",
                    borderImage: "linear-gradient(135deg, #00c8ff, #ff00fb) 1",
                    background: darkMode ? "#2d2d2d" : "white",
                    color: darkMode ? "#fff" : "#000",
                    padding: "12px",
                    transition: "all 0.3s ease",
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-8">
            {/* Who Am I */}
            <div className="p-4 mb-4" style={whiteCardStyle}>
              <h4 className="fw-bold mb-3">
                <span style={{ 
                  background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  marginRight: "8px",
                }}>
                  👋
                </span>
                Who Am I?
              </h4>
              <p style={textMutedStyle}>
                I'm a passionate Frontend Developer with over 3 years of experience
                creating modern, responsive web applications. I specialize in React.js
                and have a strong eye for design and user experience.
              </p>
              <p style={textMutedStyle}>
                My journey in web development started during my university years, and
                since then I've worked with startups and established companies to
                bring their digital visions to life. I believe in clean, maintainable
                code and intuitive user interfaces.
              </p>

              {/* Stats */}
              <div className="row mt-4 text-center">
                {[
                  { value: "3+", label: "Years Experience" },
                  { value: "20+", label: "Projects Completed" },
                  { value: "15+", label: "Happy Clients" },
                  { value: "5+", label: "Technologies" },
                ].map((stat, idx) => (
                  <div className="col-6 col-md-3 mb-2" key={idx}>
                    <h3 className="fw-bold" style={{
                      background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}>
                      {stat.value}
                    </h3>
                    <small style={textMutedStyle}>{stat.label}</small>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="p-4" style={whiteCardStyle}>
              {/* Tab Navigation */}
              <ul className="nav nav-tabs mb-4" style={{ borderBottom: "none" }}>
                {["skills", "experience", "education"].map((tab) => (
                  <li className="nav-item" key={tab}>
                    <button
                      className={`nav-link ${activeTab === tab ? "active" : ""}`}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        background: "none",
                        border: "none",
                        color: activeTab === tab ? "#ff00fb" : darkMode ? "#fff" : "#000",
                        fontWeight: activeTab === tab ? "bold" : "normal",
                        borderBottom: activeTab === tab ? "2px solid #ff00fb" : "2px solid transparent",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Tab Content */}
              {activeTab === "skills" && (
                <div className="row g-3">
                  {skills.map((skill, idx) => (
                    <div className="col-md-6" key={idx}>
                      <div 
                        className="p-3 rounded"
                        style={{
                          background: darkMode ? "#3d3d3d" : "#f8f9fa",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <div className="d-flex justify-content-between mb-2">
                          <span>
                            <span style={{ marginRight: "8px" }}>{skill.icon}</span>
                            {skill.name}
                          </span>
                          <span style={{ color: skill.color, fontWeight: "bold" }}>
                            {skill.value}%
                          </span>
                        </div>
                        <div className="progress" style={{ 
                          height: "8px", 
                          borderRadius: "50px",
                          background: darkMode ? "#555" : "#e9ecef",
                        }}>
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{
                              width: `${skill.value}%`,
                              background: skill.color,
                              transition: "width 1.5s ease",
                              borderRadius: "50px",
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "experience" && (
                <div className="position-relative">
                  {/* Timeline line */}
                  <div 
                    className="position-absolute"
                    style={{
                      left: "20px",
                      top: "10px",
                      bottom: "10px",
                      width: "2px",
                      background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
                    }}
                  ></div>
                  
                  {experience.map((job, idx) => (
                    <div 
                      className="mb-4 ps-5 position-relative"
                      key={idx}
                      style={{ cursor: "pointer" }}
                      onClick={() => setExpandedCard(expandedCard === `exp-${idx}` ? null : `exp-${idx}`)}
                    >
                      {/* Timeline dot */}
                      <div 
                        className="position-absolute rounded-circle"
                        style={{
                          left: "13px",
                          top: "5px",
                          width: "16px",
                          height: "16px",
                          background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
                          border: "3px solid white",
                          boxShadow: "0 0 0 2px #ff00fb",
                        }}
                      ></div>
                      
                      <div 
                        className="p-3 rounded"
                        style={{
                          background: darkMode ? "#3d3d3d" : "#f8f9fa",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <h6 className="fw-bold">{job.role}</h6>
                        <small style={textMutedStyle}>
                          {job.company} | {job.period}
                        </small>
                        {expandedCard === `exp-${idx}` && (
                          <p className="mt-2 mb-0 small" style={textMutedStyle}>
                            {job.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "education" && (
                <div className="row g-3">
                  {education.map((edu, idx) => (
                    <div className="col-md-6" key={idx}>
                      <div 
                        className="p-3 rounded h-100"
                        style={{
                          background: darkMode ? "#3d3d3d" : "#f8f9fa",
                          transition: "all 0.3s ease",
                          border: expandedCard === `edu-${idx}` ? "2px solid #ff00fb" : "none",
                        }}
                        onClick={() => setExpandedCard(expandedCard === `edu-${idx}` ? null : `edu-${idx}`)}
                      >
                        <h6 className="fw-bold">{edu.degree}</h6>
                        <small style={textMutedStyle}>
                          {edu.school} | {edu.period}
                        </small>
                        {expandedCard === `edu-${idx}` && (
                          <p className="mt-2 mb-0 small" style={textMutedStyle}>
                            {edu.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>
        {`
          .nav-link {
            padding: 0.5rem 1rem;
            margin: 0 0.5rem;
            cursor: pointer;
          }
          
          .nav-link:hover {
            color: #ff00fb !important;
          }
          
          .progress-bar {
            position: relative;
            overflow: visible;
          }
          
          .progress-bar::after {
            content: '';
            position: absolute;
            right: 0;
            top: -2px;
            width: 12px;
            height: 12px;
            background: white;
            border: 2px solid #ff00fb;
            border-radius: 50%;
            box-shadow: 0 0 10px rgba(255,0,251,0.5);
          }
          
          @media (max-width: 768px) {
            .container {
              padding-left: 20px;
              padding-right: 20px;
            }
          }
        `}
      </style>
    </section>
  );
};

export default About;