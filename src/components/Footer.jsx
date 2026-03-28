import React from "react";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { darkMode } = useTheme();
  const currentYear = new Date().getFullYear();

  const quickLinks = [{ name: "Home", link: "/" }, { name: "About", link: "/about" }, { name: "Projects", link: "/projects" }, { name: "Skills", link: "/skills" }, { name: "Contact", link: "/contact" }];
  const services = [{ name: "Web Development", icon: "💻" }, { name: "UI/UX Design", icon: "🎨" }, { name: "Mobile Apps", icon: "📱" }, { name: "API Development", icon: "⚙️" }];
  const socialLinks = [{ icon: "📘", name: "Facebook", link: "#", color: "#1877F2" }, { icon: "💼", name: "LinkedIn", link: "#", color: "#0077B5" }, { icon: "📱", name: "Instagram", link: "#", color: "#E4405F" }, { icon: "💻", name: "GitHub", link: "#", color: "#333" }, { icon: "🐦", name: "Twitter", link: "#", color: "#1DA1F2" }, { icon: "🎨", name: "Dribbble", link: "#", color: "#EA4C89" }];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const styles = {
    footer: { backgroundColor: darkMode ? "#0a0a0a" : "#f5f5f5", color: darkMode ? "#fff" : "#333", fontFamily: "'Inter', sans-serif", position: "relative", marginTop: "50px" },
    waveContainer: { position: "absolute", top: "-100px", left: 0, width: "100%", overflow: "hidden", lineHeight: 0, transform: "rotate(180deg)" },
    wave: { position: "relative", display: "block", width: "calc(100% + 1.3px)", height: "100px" },
    container: { maxWidth: "1200px", margin: "0 auto", padding: "80px 24px 30px", position: "relative", zIndex: 2 },
    mainContent: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: "40px", marginBottom: "50px" },
    aboutSection: { animation: "fadeInUp 0.6s ease" },
    logoContainer: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" },
    logoIcon: { width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #00c8ff, #ff00fb)", borderRadius: "50%", fontSize: "20px", fontWeight: "bold", color: "#fff" },
    logoText: { fontSize: "20px", fontWeight: "bold", color: darkMode ? "#fff" : "#333" },
    aboutText: { fontSize: "14px", lineHeight: "1.8", color: darkMode ? "#999" : "#666", margin: "0 0 25px 0" },
    newsletter: { marginTop: "20px" },
    newsletterTitle: { fontSize: "16px", fontWeight: "600", color: darkMode ? "#fff" : "#333", margin: "0 0 15px 0" },
    newsletterForm: { display: "flex", gap: "10px" },
    newsletterInput: { flex: 1, padding: "12px 15px", border: darkMode ? "1px solid #333" : "1px solid #ddd", borderRadius: "8px", backgroundColor: darkMode ? "#1a1a1a" : "#fff", color: darkMode ? "#fff" : "#333", fontSize: "14px", outline: "none" },
    newsletterButton: { padding: "12px 20px", background: "linear-gradient(135deg, #00c8ff, #ff00fb)", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: "600", cursor: "pointer", transition: "all 0.3s ease" },
    linksSection: { animation: "fadeInUp 0.6s ease 0.1s both" },
    servicesSection: { animation: "fadeInUp 0.6s ease 0.2s both" },
    contactSection: { animation: "fadeInUp 0.6s ease 0.3s both" },
    sectionTitle: { fontSize: "18px", fontWeight: "600", color: darkMode ? "#fff" : "#333", margin: "0 0 20px 0", paddingBottom: "10px" },
    linkList: { listStyle: "none", padding: 0, margin: 0 },
    linkItem: { marginBottom: "12px" },
    link: { color: darkMode ? "#999" : "#666", textDecoration: "none", fontSize: "14px", transition: "all 0.3s ease", display: "inline-block" },
    serviceList: { listStyle: "none", padding: 0, margin: 0 },
    serviceItem: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", color: darkMode ? "#999" : "#666", fontSize: "14px" },
    serviceIcon: { fontSize: "16px" },
    contactInfo: { marginBottom: "20px" },
    contactItem: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", color: darkMode ? "#999" : "#666", fontSize: "14px" },
    contactIcon: { fontSize: "16px", width: "20px" },
    socialContainer: { display: "flex", gap: "10px", flexWrap: "wrap" },
    socialIcon: { width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)", borderRadius: "50%", color: darkMode ? "#fff" : "#333", textDecoration: "none", fontSize: "18px", transition: "all 0.3s ease" },
    bottomBar: { borderTop: darkMode ? "1px solid #333" : "1px solid #eaeaea", paddingTop: "30px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" },
    copyright: { color: darkMode ? "#999" : "#666", fontSize: "14px" },
    bottomLinks: { display: "flex", gap: "15px", alignItems: "center" },
    bottomLink: { color: darkMode ? "#999" : "#666", textDecoration: "none", fontSize: "14px", transition: "color 0.3s ease" },
    separator: { color: darkMode ? "#333" : "#ddd", fontSize: "14px" },
    scrollTop: { position: "fixed", bottom: "30px", right: "30px", width: "50px", height: "50px", background: "linear-gradient(135deg, #00c8ff, #ff00fb)", color: "#fff", border: "none", borderRadius: "50%", fontSize: "24px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s ease", boxShadow: "0 5px 20px rgba(255,0,251,0.3)", zIndex: 1000 }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.waveContainer}>
      </div>
      <div style={styles.container}>
        <div style={styles.mainContent}>
          <div style={styles.aboutSection}>
            <div style={styles.logoContainer}><span style={styles.logoIcon}>P</span><span style={styles.logoText}>Portfolio</span></div>
            <p style={styles.aboutText}>Creating modern, high-performance web applications with clean design and smooth user experiences. Let's build something amazing together!</p>
            <div style={styles.newsletter}><h4 style={styles.newsletterTitle}>Subscribe to Newsletter</h4><div style={styles.newsletterForm}><input type="email" placeholder="Your email address" style={styles.newsletterInput} /><button style={styles.newsletterButton} onMouseEnter={(e) => { e.target.style.background = 'linear-gradient(135deg, #ff00fb, #00c8ff)'; e.target.style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)'; e.target.style.transform = 'scale(1)'; }}>Subscribe</button></div></div>
          </div>
          <div style={styles.linksSection}><h4 style={styles.sectionTitle}>Quick Links</h4><ul style={styles.linkList}>{quickLinks.map((link, index) => (<li key={index} style={styles.linkItem}><a href={link.link} style={styles.link} onMouseEnter={(e) => { e.target.style.color = '#ff00fb'; e.target.style.transform = 'translateX(5px)'; }} onMouseLeave={(e) => { e.target.style.color = darkMode ? "#999" : "#666"; e.target.style.transform = 'translateX(0)'; }}>→ {link.name}</a></li>))}</ul></div>
          <div style={styles.servicesSection}><h4 style={styles.sectionTitle}>Services</h4><ul style={styles.serviceList}>{services.map((service, index) => (<li key={index} style={styles.serviceItem}><span style={styles.serviceIcon}>{service.icon}</span><span style={{ color: darkMode ? "#999" : "#666" }}>{service.name}</span></li>))}</ul></div>
          <div style={styles.contactSection}><h4 style={styles.sectionTitle}>Get in Touch</h4><div style={styles.contactInfo}><div style={styles.contactItem}><span style={styles.contactIcon}>📍</span><span style={styles.contactText}>Phnom Penh, Cambodia</span></div><div style={styles.contactItem}><span style={styles.contactIcon}>📧</span><span style={styles.contactText}>phanhapich39@email.com</span></div><div style={styles.contactItem}><span style={styles.contactIcon}>📱</span><span style={styles.contactText}>+855 12 345 678</span></div><div style={styles.contactItem}><span style={styles.contactIcon}>🕒</span><span style={styles.contactText}>Mon - Fri, 9AM - 6PM</span></div></div><div style={styles.socialContainer}>{socialLinks.map((social, index) => (<a key={index} href={social.link} style={styles.socialIcon} target="_blank" rel="noopener noreferrer" onMouseEnter={(e) => { e.target.style.backgroundColor = social.color; e.target.style.color = '#fff'; e.target.style.transform = 'translateY(-5px)'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"; e.target.style.color = darkMode ? "#fff" : "#333"; e.target.style.transform = 'translateY(0)'; }}>{social.icon}</a>))}</div></div>
        </div>
        <div style={styles.bottomBar}><div style={styles.copyright}>© {currentYear} IN_PANHAPICH. All rights reserved.</div><div style={styles.bottomLinks}><a href="#" style={styles.bottomLink} onMouseEnter={(e) => e.target.style.color = '#ff00fb'} onMouseLeave={(e) => e.target.style.color = darkMode ? "#999" : "#666"}>Privacy Policy</a><span style={styles.separator}>|</span><a href="#" style={styles.bottomLink} onMouseEnter={(e) => e.target.style.color = '#ff00fb'} onMouseLeave={(e) => e.target.style.color = darkMode ? "#999" : "#666"}>Terms of Service</a><span style={styles.separator}>|</span><a href="#" style={styles.bottomLink} onMouseEnter={(e) => e.target.style.color = '#ff00fb'} onMouseLeave={(e) => e.target.style.color = darkMode ? "#999" : "#666"}>Cookie Policy</a></div><button style={styles.scrollTop} onClick={scrollToTop} onMouseEnter={(e) => { e.target.style.background = 'linear-gradient(135deg, #ff00fb, #00c8ff)'; e.target.style.transform = 'scale(1.1)'; }} onMouseLeave={(e) => { e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)'; e.target.style.transform = 'scale(1)'; }}>↑</button></div>
      </div>
      <style>{`@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } } @media (max-width: 992px) { .mainContent { grid-template-columns: repeat(2, 1fr) !important; } } @media (max-width: 576px) { .mainContent { grid-template-columns: 1fr !important; } .bottomBar { flex-direction: column !important; text-align: center !important; gap: 15px !important; } .bottomLinks { flex-wrap: wrap !important; justify-content: center !important; } .newsletterForm { flex-direction: column !important; } .scrollTop { bottom: 20px !important; right: 20px !important; } }`}</style>
    </footer>
  );
};

export default Footer;