import React from "react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", link: "#home" },
        { name: "About", link: "#about" },
        { name: "Projects", link: "#projects" },
        { name: "Skills", link: "#skills" },
        { name: "Contact", link: "#contact" }
    ];

    const services = [
        { name: "Web Development", icon: "💻" },
        { name: "UI/UX Design", icon: "🎨" },
        { name: "Mobile Apps", icon: "📱" },
        { name: "API Development", icon: "⚙️" }
    ];

    const socialLinks = [
        { icon: "📘", name: "Facebook", link: "#", color: "#1877F2" },
        { icon: "💼", name: "LinkedIn", link: "#", color: "#0077B5" },
        { icon: "📱", name: "Instagram", link: "#", color: "#E4405F" },
        { icon: "💻", name: "GitHub", link: "#", color: "#333" },
        { icon: "🐦", name: "Twitter", link: "#", color: "#1DA1F2" },
        { icon: "🎨", name: "Dribbble", link: "#", color: "#EA4C89" }
    ];

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer style={styles.footer}>
            {/* Wave SVG Divider */}
            <div style={styles.waveContainer}>
                <svg style={styles.wave} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path 
                        fill="#ffffff" 
                        fillOpacity="1" 
                        d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,170.7C1248,160,1344,128,1392,112L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
                    ></path>
                </svg>
            </div>

            <div style={styles.container}>
                {/* Main Footer Content */}
                <div style={styles.mainContent}>
                    {/* Logo & About Section */}
                    <div style={styles.aboutSection}>
                        <div style={styles.logoContainer}>
                            <span style={styles.logoIcon}>P</span>
                            <span style={styles.logoText}>Portfolio</span>
                        </div>
                        <p style={styles.aboutText}>
                            Creating modern, high-performance web applications with 
                            clean design and smooth user experiences. Let's build 
                            something amazing together!
                        </p>
                        
                        {/* Newsletter Signup */}
                        <div style={styles.newsletter}>
                            <h4 style={styles.newsletterTitle}>Subscribe to Newsletter</h4>
                            <div style={styles.newsletterForm}>
                                <input 
                                    type="email" 
                                    placeholder="Your email address"
                                    style={styles.newsletterInput}
                                />
                                <button 
                                    style={styles.newsletterButton}
                                    onMouseEnter={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #ff00fb, #00c8ff)';
                                        e.target.style.transform = 'scale(1.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)';
                                        e.target.style.transform = 'scale(1)';
                                    }}
                                >
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div style={styles.linksSection}>
                        <h4 style={styles.sectionTitle}>Quick Links</h4>
                        <ul style={styles.linkList}>
                            {quickLinks.map((link, index) => (
                                <li key={index} style={styles.linkItem}>
                                    <a 
                                        href={link.link} 
                                        style={styles.link}
                                        onMouseEnter={(e) => {
                                            e.target.style.color = '#ff00fb';
                                            e.target.style.transform = 'translateX(5px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.color = '#fff';
                                            e.target.style.transform = 'translateX(0)';
                                        }}
                                    >
                                        → {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div style={styles.servicesSection}>
                        <h4 style={styles.sectionTitle}>Services</h4>
                        <ul style={styles.serviceList}>
                            {services.map((service, index) => (
                                <li key={index} style={styles.serviceItem}>
                                    <span style={styles.serviceIcon}>{service.icon}</span>
                                    <span style={styles.serviceName}>{service.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div style={styles.contactSection}>
                        <h4 style={styles.sectionTitle}>Get in Touch</h4>
                        <div style={styles.contactInfo}>
                            <div style={styles.contactItem}>
                                <span style={styles.contactIcon}>📍</span>
                                <span style={styles.contactText}>Phnom Penh, Cambodia</span>
                            </div>
                            <div style={styles.contactItem}>
                                <span style={styles.contactIcon}>📧</span>
                                <span style={styles.contactText}>phanhapich39@email.com</span>
                            </div>
                            <div style={styles.contactItem}>
                                <span style={styles.contactIcon}>📱</span>
                                <span style={styles.contactText}>+855 12 345 678</span>
                            </div>
                            <div style={styles.contactItem}>
                                <span style={styles.contactIcon}>🕒</span>
                                <span style={styles.contactText}>Mon - Fri, 9AM - 6PM</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div style={styles.socialContainer}>
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.link}
                                    style={styles.socialIcon}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = social.color;
                                        e.target.style.color = '#fff';
                                        e.target.style.transform = 'translateY(-5px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                                        e.target.style.color = '#fff';
                                        e.target.style.transform = 'translateY(0)';
                                    }}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={styles.bottomBar}>
                    <div style={styles.copyright}>
                        © {currentYear} IN_PANHAPICH. All rights reserved.
                    </div>
                    
                    <div style={styles.bottomLinks}>
                        <a 
                            href="#" 
                            style={styles.bottomLink}
                            onMouseEnter={(e) => e.target.style.color = '#ff00fb'}
                            onMouseLeave={(e) => e.target.style.color = '#999'}
                        >
                            Privacy Policy
                        </a>
                        <span style={styles.separator}>|</span>
                        <a 
                            href="#" 
                            style={styles.bottomLink}
                            onMouseEnter={(e) => e.target.style.color = '#ff00fb'}
                            onMouseLeave={(e) => e.target.style.color = '#999'}
                        >
                            Terms of Service
                        </a>
                        <span style={styles.separator}>|</span>
                        <a 
                            href="#" 
                            style={styles.bottomLink}
                            onMouseEnter={(e) => e.target.style.color = '#ff00fb'}
                            onMouseLeave={(e) => e.target.style.color = '#999'}
                        >
                            Cookie Policy
                        </a>
                    </div>

                    {/* Scroll to Top Button */}
                    <button 
                        style={styles.scrollTop}
                        onClick={scrollToTop}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'linear-gradient(135deg, #ff00fb, #00c8ff)';
                            e.target.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)';
                            e.target.style.transform = 'scale(1)';
                        }}
                    >
                        ↑
                    </button>
                </div>
            </div>

            {/* Custom CSS */}
            <style>
                {`
                    @keyframes fadeInUp {
                        from {
                            opacity: 0;
                            transform: translateY(30px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes float {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-5px); }
                    }

                    @media (max-width: 992px) {
                        .mainContent {
                            grid-template-columns: repeat(2, 1fr) !important;
                        }
                    }

                    @media (max-width: 576px) {
                        .mainContent {
                            grid-template-columns: 1fr !important;
                        }
                        
                        .bottomBar {
                            flex-direction: column !important;
                            text-align: center !important;
                            gap: 15px !important;
                        }
                        
                        .bottomLinks {
                            flex-wrap: wrap !important;
                            justify-content: center !important;
                        }
                        
                        .newsletterForm {
                            flex-direction: column !important;
                        }
                        
                        .scrollTop {
                            bottom: 20px !important;
                            right: 20px !important;
                        }
                    }
                `}
            </style>
        </footer>
    );
};

const styles = {
    footer: {
        backgroundColor: "#0a0a0a",
        color: "#fff",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        position: "relative",
        marginTop: "50px"
    },
    waveContainer: {
        position: "absolute",
        top: "-100px",
        left: 0,
        width: "100%",
        overflow: "hidden",
        lineHeight: 0,
        transform: "rotate(180deg)"
    },
    wave: {
        position: "relative",
        display: "block",
        width: "calc(100% + 1.3px)",
        height: "100px"
    },
    container: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "80px 24px 30px",
        position: "relative",
        zIndex: 2
    },
    mainContent: {
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 2fr",
        gap: "40px",
        marginBottom: "50px"
    },
    // About Section
    aboutSection: {
        animation: "fadeInUp 0.6s ease"
    },
    logoContainer: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "20px"
    },
    logoIcon: {
        width: "40px",
        height: "40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        borderRadius: "50%",
        fontSize: "20px",
        fontWeight: "bold",
        color: "#fff"
    },
    logoText: {
        fontSize: "20px",
        fontWeight: "bold",
        color: "#fff"
    },
    aboutText: {
        fontSize: "14px",
        lineHeight: "1.8",
        color: "#999",
        margin: "0 0 25px 0"
    },
    // Newsletter
    newsletter: {
        marginTop: "20px"
    },
    newsletterTitle: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#fff",
        margin: "0 0 15px 0"
    },
    newsletterForm: {
        display: "flex",
        gap: "10px"
    },
    newsletterInput: {
        flex: 1,
        padding: "12px 15px",
        border: "1px solid #333",
        borderRadius: "8px",
        backgroundColor: "#1a1a1a",
        color: "#fff",
        fontSize: "14px",
        outline: "none",
        transition: "all 0.3s ease"
    },
    newsletterButton: {
        padding: "12px 20px",
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.3s ease"
    },
    // Sections
    linksSection: {
        animation: "fadeInUp 0.6s ease 0.1s both"
    },
    servicesSection: {
        animation: "fadeInUp 0.6s ease 0.2s both"
    },
    contactSection: {
        animation: "fadeInUp 0.6s ease 0.3s both"
    },
    sectionTitle: {
        fontSize: "18px",
        fontWeight: "600",
        color: "#fff",
        margin: "0 0 20px 0",
        position: "relative",
        paddingBottom: "10px"
    },
    linkList: {
        listStyle: "none",
        padding: 0,
        margin: 0
    },
    linkItem: {
        marginBottom: "12px"
    },
    link: {
        color: "#999",
        textDecoration: "none",
        fontSize: "14px",
        transition: "all 0.3s ease",
        display: "inline-block"
    },
    serviceList: {
        listStyle: "none",
        padding: 0,
        margin: 0
    },
    serviceItem: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "12px",
        color: "#999",
        fontSize: "14px"
    },
    serviceIcon: {
        fontSize: "16px"
    },
    serviceName: {
        transition: "color 0.3s ease"
    },
    // Contact Info
    contactInfo: {
        marginBottom: "20px"
    },
    contactItem: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "12px",
        color: "#999",
        fontSize: "14px"
    },
    contactIcon: {
        fontSize: "16px",
        width: "20px"
    },
    contactText: {
        transition: "color 0.3s ease"
    },
    // Social Links
    socialContainer: {
        display: "flex",
        gap: "10px",
        flexWrap: "wrap"
    },
    socialIcon: {
        width: "36px",
        height: "36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255,255,255,0.1)",
        borderRadius: "50%",
        color: "#fff",
        textDecoration: "none",
        fontSize: "18px",
        transition: "all 0.3s ease"
    },
    // Bottom Bar
    bottomBar: {
        borderTop: "1px solid #333",
        paddingTop: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        position: "relative"
    },
    copyright: {
        color: "#999",
        fontSize: "14px"
    },
    bottomLinks: {
        display: "flex",
        gap: "15px",
        alignItems: "center"
    },
    bottomLink: {
        color: "#999",
        textDecoration: "none",
        fontSize: "14px",
        transition: "color 0.3s ease"
    },
    separator: {
        color: "#333",
        fontSize: "14px"
    },
    // Scroll to Top Button
    scrollTop: {
        position: "fixed",
        bottom: "30px",
        right: "30px",
        width: "50px",
        height: "50px",
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        color: "#fff",
        border: "none",
        borderRadius: "50%",
        fontSize: "24px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.3s ease",
        boxShadow: "0 5px 20px rgba(255,0,251,0.3)",
        animation: "float 3s ease-in-out infinite",
        zIndex: 1000
    }
};

// Hover effects for service items
const serviceHoverStyles = `
    .serviceItem:hover .serviceName {
        color: #ff00fb;
    }
    
    .contactItem:hover .contactText {
        color: #ff00fb;
    }
    
    .newsletterInput:focus {
        border-color: #ff00fb;
        box-shadow: 0 0 0 3px rgba(255,0,251,0.1);
    }
`;

// Inject hover styles
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = serviceHoverStyles;
document.head.appendChild(styleSheet);

export default Footer;