import React, { useState, useEffect } from "react";
import logoTogi from "../images/logo-togi.jpg";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = [
    "Full Stack Developer",
    "UI/UX Enthusiast",
    "React Specialist",
    "Problem Solver"
  ];

  // Typing animation effect
  useEffect(() => {
    const currentRole = roles[textIndex % roles.length];
    let timeout;
    
    if (isDeleting) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length - 1));
        if (typedText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % roles.length);
        }
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
        if (typedText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }, 100);
    }
    
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, textIndex, roles]);

  // Parallax effect on mouse move
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 20;
    const y = (clientY / window.innerHeight - 0.5) * 20;
    setMousePosition({ x, y });
  };

  return (
    <section
      id="home"
      className="d-flex align-items-center position-relative"
      style={{ 
        minHeight: "100vh", 
        overflow: "hidden",
        background: "linear-gradient(135deg, rgba(0,200,255,0.05) 0%, rgba(255,0,251,0.05) 100%)",
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Elements */}
      <div className="position-absolute w-100 h-100" style={{ pointerEvents: "none" }}>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="position-absolute rounded-circle"
            style={{
              width: `${Math.random() * 300 + 50}px`,
              height: `${Math.random() * 300 + 50}px`,
              background: `linear-gradient(135deg, rgba(0,200,255,${0.03 + i * 0.01}), rgba(255,0,251,${0.03 + i * 0.01}))`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `translate(${mousePosition.x * (i + 1)}px, ${mousePosition.y * (i + 1)}px)`,
              transition: "transform 0.1s ease-out",
              filter: "blur(50px)",
            }}
          />
        ))}
      </div>

      <div className="container position-relative">
        <div className="row align-items-center min-vh-100">
          {/* Left Content */}
          <div className="col-lg-6 text-center text-lg-start" data-aos="fade-right">
            <span 
              className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3"
              style={{
                animation: "slideInDown 0.8s ease",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(0,200,255,0.2)",
              }}
            >
              👋 Welcome to my portfolio
            </span>

            <h1 
              className="fw-bold display-4 mt-3 mb-3"
              style={{
                animation: "slideInUp 0.8s ease 0.2s both",
              }}
            >
              Hi, I'm{" "}
              <span
                style={{
                  background: "linear-gradient(135deg,#00c8ff,#ff00fb)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundSize: "200% 200%",
                  animation: "gradientShift 3s ease infinite",
                }}
              >
                IN_PANHAPICH
              </span>
            </h1>

            <div 
              className="mb-4"
              style={{
                animation: "slideInUp 0.8s ease 0.4s both",
              }}
            >
              <h5 className="d-inline-block text-muted">
                I'm a{" "}
                <span
                  style={{
                    color: "#ff00fb",
                    borderRight: "2px solid #ff00fb",
                    paddingRight: "5px",
                    animation: "blink 0.7s infinite",
                  }}
                >
                  {typedText}
                </span>
              </h5>
            </div>

            <p 
              className="text-muted mb-4" 
              style={{ 
                maxWidth: "500px",
                animation: "slideInUp 0.8s ease 0.6s both",
                lineHeight: "1.8",
              }}
            >
              I create modern, high-performance web applications focused on
              clean design, smooth user experience, and scalable architecture.
            </p>

            {/* Quick Stats */}
            <div 
              className="d-flex gap-4 mb-4 justify-content-center justify-content-lg-start"
              style={{
                animation: "slideInUp 0.8s ease 0.8s both",
              }}
            >
              <div className="text-center">
                <h4 className="fw-bold mb-0" style={{ color: "#00c8ff" }}>3+</h4>
                <small className="text-muted">Years Experience</small>
              </div>
              <div className="text-center">
                <h4 className="fw-bold mb-0" style={{ color: "#ff00fb" }}>20+</h4>
                <small className="text-muted">Projects Done</small>
              </div>
              <div className="text-center">
                <h4 className="fw-bold mb-0" style={{ color: "#00c8ff" }}>15+</h4>
                <small className="text-muted">Happy Clients</small>
              </div>
            </div>

            <div 
              className="d-flex gap-3 justify-content-center justify-content-lg-start"
              style={{
                animation: "slideInUp 0.8s ease 1s both",
              }}
            >
              <a
                href="#projects"
                className="btn text-white px-4 py-2 shadow"
                style={{
                  borderRadius: "999px",
                  background: "linear-gradient(135deg,#00c8ff,#ff00fb)",
                  border: "none",
                  position: "relative",
                  overflow: "hidden",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.boxShadow = "0 10px 25px rgba(255,0,251,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "none";
                }}
              >
                <span className="position-relative z-1">View Projects</span>
                <div 
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background: "linear-gradient(135deg,#ff00fb,#00c8ff)",
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = 1}
                  onMouseLeave={(e) => e.target.style.opacity = 0}
                ></div>
              </a>

              <a
                href="#contact"
                className="btn btn-outline-primary px-4 py-2"
                style={{
                  borderRadius: "999px",
                  border: "2px solid",
                  borderImage: "linear-gradient(135deg, #00c8ff, #ff00fb) 1",
                  background: "transparent",
                  color: "#333",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "linear-gradient(135deg,#00c8ff,#ff00fb)";
                  e.target.style.color = "#fff";
                  e.target.style.border = "none";
                  e.target.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "#333";
                  e.target.style.border = "2px solid";
                  e.target.style.borderImage = "linear-gradient(135deg, #00c8ff, #ff00fb) 1";
                  e.target.style.transform = "scale(1)";
                }}
              >
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div 
              className="d-flex gap-2 mt-4 justify-content-center justify-content-lg-start"
              style={{
                animation: "slideInUp 0.8s ease 1.2s both",
              }}
            >
              {[
                { icon: "📘", link: "#", label: "Facebook" },
                { icon: "💼", link: "#", label: "LinkedIn" },
                { icon: "📱", link: "#", label: "Instagram" },
                { icon: "💻", link: "#", label: "GitHub" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(0,200,255,0.2)",
                    color: "#333",
                    textDecoration: "none",
                    fontSize: "1.2rem",
                    transition: "all 0.3s ease",
                  }}
                  aria-label={social.label}
                  onMouseEnter={(e) => {
                    e.target.style.background = "linear-gradient(135deg,#00c8ff,#ff00fb)";
                    e.target.style.color = "#fff";
                    e.target.style.transform = "translateY(-5px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(255,255,255,0.1)";
                    e.target.style.color = "#333";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 mt-5 mt-lg-0 text-center position-relative">
            <div
              className="position-relative mx-auto"
              style={{
                width: "350px",
                height: "350px",
                animation: "float 6s ease-in-out infinite",
              }}
            >
              {/* Animated gradient border */}
              <div
                className="position-absolute w-100 h-100 rounded-circle"
                style={{
                  background: "linear-gradient(135deg,#00c8ff,#ff00fb,#00c8ff)",
                  backgroundSize: "300% 300%",
                  animation: "gradientShift 6s ease infinite",
                  padding: "8px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                }}
              >
                {/* Image container */}
                <div
                  className="w-100 h-100 rounded-circle overflow-hidden"
                  style={{
                    background: "white",
                  }}
                >
                  <img
                    src={logoTogi}
                    alt="Profile"
                    className="w-100 h-100"
                    style={{
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                    onMouseEnter={(e) => e.target.style.transform = "scale(1.1)"}
                    onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                  />
                </div>
              </div>

              {/* Floating elements */}
              <div
                className="position-absolute"
                style={{
                  top: "10%",
                  right: "0",
                  animation: "float 4s ease-in-out infinite",
                }}
              >
                <span style={{ fontSize: "2rem" }}>⚛️</span>
              </div>
              <div
                className="position-absolute"
                style={{
                  bottom: "10%",
                  left: "0",
                  animation: "float 5s ease-in-out infinite 1s",
                }}
              >
                <span style={{ fontSize: "2rem" }}>🎨</span>
              </div>
              <div
                className="position-absolute"
                style={{
                  top: "50%",
                  right: "-10%",
                  animation: "float 4.5s ease-in-out infinite 0.5s",
                }}
              >
                <span style={{ fontSize: "2rem" }}>💻</span>
              </div>
            </div>

            {/* Scroll indicator */}
            <div 
              className="position-absolute bottom-0 start-50 translate-middle-x"
              style={{
                animation: "bounce 2s ease infinite",
                cursor: "pointer",
              }}
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="d-flex flex-column align-items-center">
                <small className="text-muted mb-2">Scroll Down</small>
                <div style={{ fontSize: "1.5rem" }}>↓</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>
        {`
          @keyframes slideInDown {
            from {
              opacity: 0;
              transform: translateY(-30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }

          @keyframes bounce {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(10px); }
          }

          @keyframes blink {
            0%, 100% { border-color: transparent; }
            50% { border-color: #ff00fb; }
          }

          .btn {
            position: relative;
            overflow: hidden;
          }

          .btn::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
          }

          .btn:active::after {
            width: 300px;
            height: 300px;
          }

          @media (max-width: 768px) {
            .display-4 {
              font-size: 2.5rem;
            }
            
            .position-absolute.bottom-0 {
              display: none;
            }
          }
        `}
      </style>
    </section>
  );
};

export default HeroSection;