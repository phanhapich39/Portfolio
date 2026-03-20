import React, { useState } from "react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [formStatus, setFormStatus] = useState({
        submitted: false,
        success: false,
        message: ""
    });
    const [hoveredField, setHoveredField] = useState(null);

    const contactInfo = [
        {
            icon: "📧",
            title: "Email",
            value: "phanhapich39@email.com",
            link: "mailto:phanhapich39@email.com",
            color: "#00c8ff"
        },
        {
            icon: "📱",
            title: "Phone",
            value: "+855 12 345 678",
            link: "tel:+85512345678",
            color: "#ff00fb"
        },
        {
            icon: "📍",
            title: "Location",
            value: "Phnom Penh, Cambodia",
            link: "https://maps.google.com/?q=Phnom+Penh+Cambodia",
            color: "#00c8ff"
        },
        {
            icon: "💼",
            title: "Freelance",
            value: "Available",
            link: "#",
            color: "#ff00fb"
        }
    ];

    const socialLinks = [
        { icon: "📘", name: "Facebook", link: "#", color: "#1877F2" },
        { icon: "💼", name: "LinkedIn", link: "#", color: "#0077B5" },
        { icon: "📱", name: "Instagram", link: "#", color: "#E4405F" },
        { icon: "💻", name: "GitHub", link: "#", color: "#333" },
        { icon: "🐦", name: "Twitter", link: "#", color: "#1DA1F2" },
        { icon: "🎨", name: "Dribbble", link: "#", color: "#EA4C89" }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Simulate form submission
        setFormStatus({
            submitted: true,
            success: true,
            message: "Thank you for your message! I'll get back to you soon."
        });
        
        // Reset form after 3 seconds
        setTimeout(() => {
            setFormStatus({
                submitted: false,
                success: false,
                message: ""
            });
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });
        }, 3000);
    };

    return (
        <section className="contact-section" style={styles.section} id="contact">
            {/* Background Pattern */}
            <div style={styles.backgroundPattern}></div>
            
            <div style={styles.container}>
                {/* Header */}
                <div style={styles.header}>
                    <span style={styles.sectionLabel}>GET IN TOUCH</span>
                    <h1 style={styles.title}>
                        Contact <span style={styles.gradientText}>Me</span>
                    </h1>
                    <p style={styles.description}>
                        Have a project in mind? Let's work together to create something amazing. 
                        I'm always open to discussing new opportunities and interesting projects.
                    </p>
                </div>

                <div style={styles.content}>
                    {/* Left Side - Contact Info */}
                    <div style={styles.infoSection}>
                        <h2 style={styles.infoTitle}>Let's Connect</h2>
                        <p style={styles.infoText}>
                            I'm currently available for freelance work and full-time opportunities. 
                            Feel free to reach out through any of these channels:
                        </p>

                        {/* Contact Info Cards */}
                        <div style={styles.infoGrid}>
                            {contactInfo.map((info, index) => (
                                <a
                                    key={index}
                                    href={info.link}
                                    style={styles.infoCard}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-5px)';
                                        e.currentTarget.style.boxShadow = `0 15px 30px ${info.color}20`;
                                        e.currentTarget.style.borderColor = info.color;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)';
                                        e.currentTarget.style.borderColor = '#eaeaea';
                                    }}
                                >
                                    <span style={styles.infoIcon}>{info.icon}</span>
                                    <div style={styles.infoContent}>
                                        <h3 style={styles.infoCardTitle}>{info.title}</h3>
                                        <p style={styles.infoCardValue}>{info.value}</p>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div style={styles.socialSection}>
                            <h3 style={styles.socialTitle}>Follow Me</h3>
                            <div style={styles.socialGrid}>
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.link}
                                        style={styles.socialLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-5px)';
                                            e.currentTarget.style.backgroundColor = social.color;
                                            e.currentTarget.style.color = '#fff';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.backgroundColor = '#f5f5f5';
                                            e.currentTarget.style.color = '#333';
                                        }}
                                    >
                                        <span style={styles.socialIcon}>{social.icon}</span>
                                        <span style={styles.socialName}>{social.name}</span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Office Hours */}
                        <div style={styles.hoursSection}>
                            <h3 style={styles.hoursTitle}>🕒 Office Hours</h3>
                            <div style={styles.hoursGrid}>
                                <div style={styles.hoursItem}>
                                    <span style={styles.hoursDay}>Monday - Friday</span>
                                    <span style={styles.hoursTime}>9:00 AM - 6:00 PM</span>
                                </div>
                                <div style={styles.hoursItem}>
                                    <span style={styles.hoursDay}>Saturday</span>
                                    <span style={styles.hoursTime}>10:00 AM - 4:00 PM</span>
                                </div>
                                <div style={styles.hoursItem}>
                                    <span style={styles.hoursDay}>Sunday</span>
                                    <span style={styles.hoursTime}>Closed</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div style={styles.formSection}>
                        <h2 style={styles.formTitle}>Send Me a Message</h2>
                        
                        {formStatus.submitted ? (
                            <div style={styles.successMessage}>
                                <span style={styles.successIcon}>✓</span>
                                <p style={styles.successText}>{formStatus.message}</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={styles.form}>
                                {/* Name Field */}
                                <div style={styles.formGroup}>
                                    <label 
                                        style={styles.label}
                                        onMouseEnter={() => setHoveredField('name')}
                                        onMouseLeave={() => setHoveredField(null)}
                                    >
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        style={{
                                            ...styles.input,
                                            ...(hoveredField === 'name' ? styles.inputHover : {}),
                                            borderColor: formData.name ? '#ff00fb' : '#eaeaea'
                                        }}
                                        placeholder="John Doe"
                                        onFocus={() => setHoveredField('name')}
                                        onBlur={() => setHoveredField(null)}
                                    />
                                </div>

                                {/* Email Field */}
                                <div style={styles.formGroup}>
                                    <label 
                                        style={styles.label}
                                        onMouseEnter={() => setHoveredField('email')}
                                        onMouseLeave={() => setHoveredField(null)}
                                    >
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        style={{
                                            ...styles.input,
                                            ...(hoveredField === 'email' ? styles.inputHover : {}),
                                            borderColor: formData.email ? '#ff00fb' : '#eaeaea'
                                        }}
                                        placeholder="john@example.com"
                                        onFocus={() => setHoveredField('email')}
                                        onBlur={() => setHoveredField(null)}
                                    />
                                </div>

                                {/* Subject Field */}
                                <div style={styles.formGroup}>
                                    <label 
                                        style={styles.label}
                                        onMouseEnter={() => setHoveredField('subject')}
                                        onMouseLeave={() => setHoveredField(null)}
                                    >
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        required
                                        style={{
                                            ...styles.input,
                                            ...(hoveredField === 'subject' ? styles.inputHover : {}),
                                            borderColor: formData.subject ? '#ff00fb' : '#eaeaea'
                                        }}
                                        placeholder="Project Inquiry"
                                        onFocus={() => setHoveredField('subject')}
                                        onBlur={() => setHoveredField(null)}
                                    />
                                </div>

                                {/* Message Field */}
                                <div style={styles.formGroup}>
                                    <label 
                                        style={styles.label}
                                        onMouseEnter={() => setHoveredField('message')}
                                        onMouseLeave={() => setHoveredField(null)}
                                    >
                                        Your Message
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                        rows="6"
                                        style={{
                                            ...styles.textarea,
                                            ...(hoveredField === 'message' ? styles.inputHover : {}),
                                            borderColor: formData.message ? '#ff00fb' : '#eaeaea'
                                        }}
                                        placeholder="Tell me about your project..."
                                        onFocus={() => setHoveredField('message')}
                                        onBlur={() => setHoveredField(null)}
                                    />
                                </div>

                                {/* Submit Button */}
                                <button 
                                    type="submit" 
                                    style={styles.submitButton}
                                    onMouseEnter={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #ff00fb, #00c8ff)';
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 10px 25px rgba(255,0,251,0.3)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)';
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                >
                                    <span style={styles.buttonIcon}>📨</span>
                                    Send Message
                                </button>

                                {/* Form Footer */}
                                <p style={styles.formFooter}>
                                    I'll get back to you within 24-48 hours.
                                </p>
                            </form>
                        )}
                    </div>
                </div>

                {/* Map Section */}
                <div style={styles.mapSection}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31277.61968813478!2d104.880583!3d11.556374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c01ee9a5b9f0e8a!2sPhnom%20Penh%2C%20Cambodia!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                        style={styles.map}
                        title="Location Map"
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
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

                    @keyframes gradientShift {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }

                    @keyframes pulse {
                        0%, 100% { transform: scale(1); }
                        50% { transform: scale(1.05); }
                    }

                    @media (max-width: 992px) {
                        .content {
                            grid-template-columns: 1fr !important;
                            gap: 40px !important;
                        }
                        
                        .infoSection {
                            order: 2 !important;
                        }
                        
                        .formSection {
                            order: 1 !important;
                        }
                    }

                    @media (max-width: 768px) {
                        .title {
                            font-size: 40px !important;
                        }
                        
                        .infoGrid {
                            grid-template-columns: 1fr !important;
                        }
                        
                        .socialGrid {
                            grid-template-columns: repeat(2, 1fr) !important;
                        }
                    }

                    @media (max-width: 576px) {
                        .socialGrid {
                            grid-template-columns: 1fr !important;
                        }
                        
                        .map {
                            height: 300px !important;
                        }
                    }
                `}
            </style>
        </section>
    );
};

const styles = {
    section: {
        padding: "100px 0",
        backgroundColor: "#ffffff",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        position: "relative",
        overflow: "hidden"
    },
    backgroundPattern: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "radial-gradient(circle at 20% 50%, rgba(0,200,255,0.03) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,0,251,0.03) 0%, transparent 50%)",
        pointerEvents: "none"
    },
    container: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 24px",
        position: "relative",
        zIndex: 2
    },
    header: {
        textAlign: "center",
        marginBottom: "60px"
    },
    sectionLabel: {
        color: "#ff00fb",
        fontSize: "16px",
        fontWeight: "600",
        letterSpacing: "2px",
        textTransform: "uppercase",
        display: "block",
        marginBottom: "16px"
    },
    title: {
        fontSize: "56px",
        fontWeight: "700",
        color: "#0a0a0a",
        margin: "0 0 20px 0",
        lineHeight: "1.2"
    },
    gradientText: {
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundSize: "200% 200%",
        animation: "gradientShift 3s ease infinite"
    },
    description: {
        fontSize: "18px",
        color: "#666",
        maxWidth: "700px",
        margin: "0 auto",
        lineHeight: "1.6"
    },
    content: {
        display: "grid",
        gridTemplateColumns: "1fr 1.5fr",
        gap: "50px",
        marginBottom: "60px"
    },
    // Info Section Styles
    infoSection: {
        animation: "fadeInUp 0.6s ease"
    },
    infoTitle: {
        fontSize: "28px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 15px 0"
    },
    infoText: {
        fontSize: "16px",
        color: "#666",
        lineHeight: "1.6",
        margin: "0 0 30px 0"
    },
    infoGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "15px",
        marginBottom: "30px"
    },
    infoCard: {
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "15px",
        border: "1px solid #eaeaea",
        textDecoration: "none",
        transition: "all 0.3s ease",
        display: "flex",
        alignItems: "center",
        gap: "15px"
    },
    infoIcon: {
        fontSize: "24px",
        width: "50px",
        height: "50px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        borderRadius: "12px"
    },
    infoContent: {
        flex: 1
    },
    infoCardTitle: {
        fontSize: "14px",
        fontWeight: "500",
        color: "#999",
        margin: "0 0 5px 0"
    },
    infoCardValue: {
        fontSize: "15px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: 0
    },
    // Social Links
    socialSection: {
        marginBottom: "30px"
    },
    socialTitle: {
        fontSize: "18px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 15px 0"
    },
    socialGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px"
    },
    socialLink: {
        padding: "10px",
        backgroundColor: "#f5f5f5",
        borderRadius: "10px",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        transition: "all 0.3s ease",
        color: "#333"
    },
    socialIcon: {
        fontSize: "18px"
    },
    socialName: {
        fontSize: "13px",
        fontWeight: "500"
    },
    // Hours Section
    hoursSection: {
        backgroundColor: "#f9f9f9",
        borderRadius: "15px",
        padding: "20px"
    },
    hoursTitle: {
        fontSize: "18px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 15px 0"
    },
    hoursGrid: {
        display: "flex",
        flexDirection: "column",
        gap: "10px"
    },
    hoursItem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    hoursDay: {
        fontSize: "14px",
        color: "#666"
    },
    hoursTime: {
        fontSize: "14px",
        fontWeight: "600",
        color: "#0a0a0a"
    },
    // Form Section
    formSection: {
        backgroundColor: "#fff",
        borderRadius: "30px",
        padding: "40px",
        border: "1px solid #eaeaea",
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        animation: "fadeInUp 0.6s ease 0.2s both"
    },
    formTitle: {
        fontSize: "28px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 30px 0"
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "20px"
    },
    formGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "8px"
    },
    label: {
        fontSize: "14px",
        fontWeight: "500",
        color: "#0a0a0a",
        transition: "color 0.3s ease"
    },
    input: {
        padding: "15px",
        border: "2px solid #eaeaea",
        borderRadius: "12px",
        fontSize: "15px",
        transition: "all 0.3s ease",
        outline: "none"
    },
    textarea: {
        padding: "15px",
        border: "2px solid #eaeaea",
        borderRadius: "12px",
        fontSize: "15px",
        transition: "all 0.3s ease",
        outline: "none",
        resize: "vertical",
        fontFamily: "inherit"
    },
    inputHover: {
        borderColor: "#ff00fb",
        boxShadow: "0 0 0 4px rgba(255,0,251,0.1)",
        transform: "translateY(-2px)"
    },
    submitButton: {
        padding: "16px 32px",
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        color: "#fff",
        border: "none",
        borderRadius: "50px",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.3s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        marginTop: "10px"
    },
    buttonIcon: {
        fontSize: "20px"
    },
    formFooter: {
        fontSize: "13px",
        color: "#999",
        textAlign: "center",
        margin: "10px 0 0 0"
    },
    successMessage: {
        padding: "40px",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
        borderRadius: "20px"
    },
    successIcon: {
        display: "inline-block",
        width: "60px",
        height: "60px",
        backgroundColor: "#00c8ff",
        color: "#fff",
        fontSize: "30px",
        lineHeight: "60px",
        textAlign: "center",
        borderRadius: "50%",
        marginBottom: "20px",
        animation: "pulse 2s infinite"
    },
    successText: {
        fontSize: "18px",
        color: "#0a0a0a",
        margin: 0
    },
    // Map Section
    mapSection: {
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid #eaeaea"
    },
    map: {
        width: "100%",
        height: "400px",
        border: "none"
    }
};

export default Contact;