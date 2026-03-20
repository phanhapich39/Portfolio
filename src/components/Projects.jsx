import React, { useState } from "react";

// Use placeholder images instead of local files
const Projects = () => {
    const [activeFilter, setActiveFilter] = useState("All Projects");
    const [selectProject, setSelectProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [hoveredProject, setHoveredProject] = useState(null);

    const projectsCategories = [
        { id: "all", label: "All Projects" },
        { id: "design", label: "Design" },
        { id: "web", label: "Web" },
        { id: "fullstack", label: "Full Stack" }
    ];

    const projects = [
        {
            id: 1,
            year: "2023",
            category: "Design",
            icon: "✈️",
            title: "Travel Booking UI",
            description: "Modern travel booking interface with smooth animations and responsive design.",
            technologies: ["Figma", "React", "Tailwind", "Framer Motion"],
            image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
            demoLink: "#",
            codeLink: "#",
            featured: true
        },
        {
            id: 2,
            year: "2023",
            category: "Web",
            icon: "💰",
            title: "Cryptocurrency Dashboard",
            description: "Real-time crypto tracking dashboard with portfolio management.",
            technologies: ["Next.js", "TypeScript", "WebSocket", "Chart.js"],
            image: "https://images.unsplash.com/photo-1642790551116-18e150f248e3?auto=format&fit=crop&w=800&q=80",
            demoLink: "#",
            codeLink: "#",
            featured: true
        },
        {
            id: 3,
            year: "2022",
            category: "Full Stack",
            icon: "📊",
            title: "Social Media Analytics",
            description: "Analytics platform for social media performance and insights.",
            technologies: ["Vue.js", "Python", "Django", "Redis"],
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
            demoLink: "#",
            codeLink: "#"
        },
        {
            id: 4,
            year: "2022",
            category: "Web",
            icon: "🏥",
            title: "Healthcare Portal",
            description: "Comprehensive healthcare management system for patients and doctors.",
            technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
            demoLink: "#",
            codeLink: "#"
        },
        {
            id: 5,
            year: "2021",
            category: "Design",
            icon: "🎮",
            title: "Gaming Community App",
            description: "UI/UX design for a gaming community platform with social features.",
            technologies: ["Figma", "Adobe XD", "Illustrator", "After Effects"],
            image: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=800&q=80",
            demoLink: "#",
            codeLink: "#"
        },
        {
            id: 6,
            year: "2021",
            category: "Full Stack",
            icon: "📚",
            title: "E-Learning Platform",
            description: "Online learning platform with video courses and student progress tracking.",
            technologies: ["React", "Express", "PostgreSQL", "Redis"],
            image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
            demoLink: "#",
            codeLink: "#"
        }
    ];

    // Statistics data
    const statistics = [
        { value: "50+", label: "Projects Completed", icon: "🚀" },
        { value: "25+", label: "Happy Clients", icon: "😊" },
        { value: "98%", label: "Client Satisfaction", icon: "⭐" },
        { value: "15K+", label: "Lines of Code", icon: "💻" }
    ];

    // Filter projects based on active category
    const filteredProjects = activeFilter === "All Projects" 
        ? projects 
        : projects.filter(project => project.category === activeFilter);

    const openModal = (project) => {
        setSelectProject(project);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectProject(null);
        document.body.style.overflow = 'unset';
    };

    return (
        <section className="projects-section" style={styles.section} id="projects">
            {/* Background Pattern */}
            <div style={styles.backgroundPattern}></div>
            
            <div style={styles.container}>
                <div style={styles.header}>
                    <span style={styles.sectionLabel}>MY WORK</span>
                    <h1 style={styles.title}>
                        Featured <span style={styles.gradientText}>Projects</span>
                    </h1>
                    <p style={styles.description}>
                        Here are some of my latest projects. Each project represents a unique challenge 
                        and solution in modern web development.
                    </p>
                </div>

                {/* Categories */}
                <div style={styles.categories}>
                    {projectsCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveFilter(category.label)}
                            style={{
                                ...styles.categoryButton,
                                ...(activeFilter === category.label ? styles.activeCategory : {}),
                                ...(hoveredProject === category.id ? styles.categoryButtonHover : {})
                            }}
                            onMouseEnter={() => setHoveredProject(category.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div style={styles.projectsGrid}>
                    {filteredProjects.map((project, index) => (
                        <div 
                            key={project.id} 
                            style={{
                                ...styles.projectCard,
                                ...(hoveredProject === project.id ? styles.projectCardHover : {}),
                                animation: `fadeInUp 0.6s ease ${index * 0.1}s both`
                            }}
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                            onClick={() => openModal(project)}
                        >
                            <div style={styles.projectImage}>
                                <img 
                                    src={project.image} 
                                    alt={project.title}
                                    style={{
                                        ...styles.image,
                                        transform: hoveredProject === project.id ? 'scale(1.1)' : 'scale(1)'
                                    }}
                                />
                                <div style={styles.projectMeta}>
                                    <span style={styles.yearBadge}>{project.year}</span>
                                    <span style={styles.categoryBadge}>
                                        {project.icon} {project.category}
                                    </span>
                                </div>
                                
                                {/* Overlay on hover */}
                                {hoveredProject === project.id && (
                                    <div style={styles.projectOverlay}>
                                        <span style={styles.overlayText}>View Details →</span>
                                    </div>
                                )}
                            </div>
                            
                            <div style={styles.projectContent}>
                                <h3 style={styles.projectTitle}>{project.title}</h3>
                                <p style={styles.projectDescription}>{project.description}</p>
                                
                                <div style={styles.techStack}>
                                    {project.technologies.map((tech, index) => (
                                        <span key={index} style={styles.techTag}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                
                                <button 
                                    style={styles.viewDetails}
                                    onMouseEnter={(e) => {
                                        e.target.style.gap = '10px';
                                        e.target.style.color = '#ff00fb';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.gap = '6px';
                                        e.target.style.color = '#0a0a0a';
                                    }}
                                >
                                    View Details →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Statistics Section */}
                <div style={styles.statsContainer}>
                    {statistics.map((stat, index) => (
                        <div 
                            key={index} 
                            style={styles.statCard}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = '0 20px 30px rgba(255,0,251,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)';
                            }}
                        >
                            <span style={styles.statIcon}>{stat.icon}</span>
                            <h2 style={styles.statValue}>{stat.value}</h2>
                            <p style={styles.statLabel}>{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div style={styles.ctaContainer}>
                    <div style={styles.ctaContent}>
                        <h2 style={styles.ctaTitle}>
                            Have a project in mind?
                        </h2>
                        <p style={styles.ctaDescription}>
                            I'm always open to discussing new opportunities and interesting projects. 
                            Let's bring your ideas to life!
                        </p>
                        <div style={styles.ctaButtons}>
                            <a 
                                href="#contact" 
                                style={styles.ctaPrimary}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #ff00fb, #00c8ff)';
                                    e.target.style.transform = 'scale(1.05)';
                                    e.target.style.boxShadow = '0 10px 25px rgba(255,0,251,0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)';
                                    e.target.style.transform = 'scale(1)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            >
                                Start a Project
                            </a>
                            <a 
                                href="#projects" 
                                style={styles.ctaSecondary}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#0a0a0a';
                                    e.target.style.color = '#fff';
                                    e.target.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'transparent';
                                    e.target.style.color = '#0a0a0a';
                                    e.target.style.transform = 'scale(1)';
                                }}
                            >
                                View All Projects
                            </a>
                        </div>
                    </div>
                </div>

                {/* Show message if no projects */}
                {filteredProjects.length === 0 && (
                    <div style={styles.noProjects}>
                        <p>No projects found in this category.</p>
                    </div>
                )}

                {/* Modal */}
                {isModalOpen && selectProject && (
                    <div style={styles.modalOverlay} onClick={closeModal}>
                        <div 
                            style={styles.modal} 
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button 
                                style={styles.closeButton} 
                                onClick={closeModal}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)';
                                    e.target.style.color = '#fff';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = '#f5f5f5';
                                    e.target.style.color = '#333';
                                }}
                            >
                                ×
                            </button>
                            
                            <div style={styles.modalImageContainer}>
                                <img 
                                    src={selectProject.image} 
                                    alt={selectProject.title}
                                    style={styles.modalImage}
                                />
                                <div style={styles.modalImageOverlay}>
                                    <span style={styles.modalYearBadge}>{selectProject.year}</span>
                                    <span style={styles.modalCategoryBadge}>
                                        {selectProject.icon} {selectProject.category}
                                    </span>
                                </div>
                            </div>
                            
                            <div style={styles.modalContent}>
                                <h2 style={styles.modalTitle}>{selectProject.title}</h2>
                                <p style={styles.modalDescription}>{selectProject.description}</p>
                                
                                <div style={styles.modalTechStack}>
                                    <h4 style={styles.modalSubtitle}>Technologies Used:</h4>
                                    <div style={styles.techTags}>
                                        {selectProject.technologies.map((tech, index) => (
                                            <span key={index} style={styles.modalTechTag}>{tech}</span>
                                        ))}
                                    </div>
                                </div>
                                
                                <div style={styles.modalActions}>
                                    <a 
                                        href={selectProject.demoLink} 
                                        style={styles.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onMouseEnter={(e) => {
                                            e.target.style.background = 'linear-gradient(135deg, #ff00fb, #00c8ff)';
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 10px 20px rgba(255,0,251,0.3)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = 'linear-gradient(135deg, #00c8ff, #ff00fb)';
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    >
                                        Live Demo
                                    </a>
                                    <a 
                                        href={selectProject.codeLink} 
                                        style={styles.sourceCode}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onMouseEnter={(e) => {
                                            e.target.style.background = '#0a0a0a';
                                            e.target.style.color = '#fff';
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = 'transparent';
                                            e.target.style.color = '#0a0a0a';
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    >
                                        Source Code
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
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

                    @keyframes float {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-10px); }
                    }

                    @media (max-width: 992px) {
                        .projects-section {
                            padding: 60px 0;
                        }
                        
                        .projectsGrid {
                            grid-template-columns: repeat(2, 1fr) !important;
                        }
                    }

                    @media (max-width: 768px) {
                        h1 {
                            font-size: 40px !important;
                        }
                        
                        .projectsGrid {
                            grid-template-columns: 1fr !important;
                        }
                        
                        .statsContainer {
                            grid-template-columns: repeat(2, 1fr) !important;
                        }
                    }

                    @media (max-width: 576px) {
                        .statsContainer {
                            grid-template-columns: 1fr !important;
                        }
                        
                        .ctaButtons {
                            flex-direction: column !important;
                        }
                        
                        .modalContent {
                            padding: 24px !important;
                        }
                        
                        .modalTitle {
                            font-size: 28px !important;
                        }
                        
                        .modalActions {
                            flex-direction: column !important;
                        }
                        
                        .modalActions a {
                            text-align: center !important;
                        }
                    }
                `}
            </style>
        </section>
    );
};

// Enhanced styles object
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
        lineHeight: "1.6",
        fontWeight: "400"
    },
    categories: {
        display: "flex",
        justifyContent: "center",
        gap: "12px",
        marginBottom: "60px",
        flexWrap: "wrap"
    },
    categoryButton: {
        padding: "12px 28px",
        border: "1px solid #e0e0e0",
        borderRadius: "30px",
        backgroundColor: "transparent",
        color: "#555",
        fontSize: "15px",
        fontWeight: "500",
        cursor: "pointer",
        transition: "all 0.3s ease",
        outline: "none",
        position: "relative",
        overflow: "hidden"
    },
    categoryButtonHover: {
        transform: "translateY(-2px)",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
    },
    activeCategory: {
        backgroundColor: "#0a0a0a",
        borderColor: "#0a0a0a",
        color: "#fff"
    },
    projectsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "30px",
        marginBottom: "80px"
    },
    projectCard: {
        backgroundColor: "#fff",
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid #eaeaea",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative",
        boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
    },
    projectCardHover: {
        transform: "translateY(-10px)",
        boxShadow: "0 20px 30px rgba(0,0,0,0.1)",
        borderColor: "#ff00fb"
    },
    projectImage: {
        position: "relative",
        height: "220px",
        overflow: "hidden",
        borderBottom: "1px solid #eaeaea"
    },
    image: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
    },
    projectOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "linear-gradient(135deg, rgba(0,200,255,0.95), rgba(255,0,251,0.95))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "fadeIn 0.3s ease"
    },
    overlayText: {
        color: "#fff",
        fontSize: "16px",
        fontWeight: "600",
        letterSpacing: "1px",
        textTransform: "uppercase",
        border: "2px solid #fff",
        padding: "10px 20px",
        borderRadius: "40px"
    },
    projectMeta: {
        position: "absolute",
        top: "16px",
        left: "16px",
        right: "16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 2
    },
    yearBadge: {
        backgroundColor: "#0a0a0a",
        color: "#fff",
        padding: "6px 16px",
        borderRadius: "30px",
        fontSize: "13px",
        fontWeight: "500",
        letterSpacing: "0.5px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },
    categoryBadge: {
        backgroundColor: "rgba(255,255,255,0.95)",
        color: "#0a0a0a",
        padding: "6px 16px",
        borderRadius: "30px",
        fontSize: "13px",
        fontWeight: "500",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        backdropFilter: "blur(10px)"
    },
    projectContent: {
        padding: "24px",
        flex: 1,
        display: "flex",
        flexDirection: "column"
    },
    projectTitle: {
        fontSize: "20px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 10px 0",
        lineHeight: "1.3"
    },
    projectDescription: {
        fontSize: "14px",
        color: "#555",
        lineHeight: "1.6",
        margin: "0 0 16px 0",
        flex: 1
    },
    techStack: {
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
        marginBottom: "20px"
    },
    techTag: {
        color: "#0a0a0a",
        textDecoration: "none",
        fontSize: "11px",
        padding: "4px 12px",
        backgroundColor: "#f5f5f5",
        borderRadius: "30px",
        fontWeight: "500",
        border: "1px solid #eaeaea",
        transition: "all 0.2s ease",
        letterSpacing: "0.3px"
    },
    viewDetails: {
        backgroundColor: "transparent",
        border: "none",
        color: "#0a0a0a",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        padding: "0",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        transition: "all 0.2s ease",
        marginTop: "auto",
        width: "fit-content"
    },
    // Statistics Styles
    statsContainer: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "30px",
        marginBottom: "80px",
        padding: "40px 0",
        borderTop: "1px solid #eaeaea",
        borderBottom: "1px solid #eaeaea"
    },
    statCard: {
        textAlign: "center",
        padding: "20px",
        borderRadius: "20px",
        transition: "all 0.3s ease",
        cursor: "pointer",
        backgroundColor: "#fff",
        boxShadow: "0 10px 20px rgba(0,0,0,0.05)"
    },
    statIcon: {
        fontSize: "32px",
        marginBottom: "15px",
        display: "block",
        animation: "float 3s ease-in-out infinite"
    },
    statValue: {
        fontSize: "36px",
        fontWeight: "700",
        color: "#0a0a0a",
        margin: "0 0 5px 0",
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
    },
    statLabel: {
        fontSize: "14px",
        color: "#666",
        margin: 0,
        fontWeight: "500",
        letterSpacing: "0.5px"
    },
    // CTA Styles
    ctaContainer: {
        background: "linear-gradient(135deg, rgba(0,200,255,0.05), rgba(255,0,251,0.05))",
        borderRadius: "40px",
        padding: "60px",
        textAlign: "center",
        border: "1px solid rgba(255,0,251,0.1)",
        position: "relative",
        overflow: "hidden"
    },
    ctaContent: {
        maxWidth: "700px",
        margin: "0 auto",
        position: "relative",
        zIndex: 2
    },
    ctaTitle: {
        fontSize: "42px",
        fontWeight: "700",
        color: "#0a0a0a",
        margin: "0 0 20px 0",
        lineHeight: "1.2"
    },
    ctaDescription: {
        fontSize: "18px",
        color: "#666",
        lineHeight: "1.6",
        margin: "0 0 40px 0"
    },
    ctaButtons: {
        display: "flex",
        gap: "20px",
        justifyContent: "center"
    },
    ctaPrimary: {
        padding: "16px 40px",
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        color: "#fff",
        textDecoration: "none",
        borderRadius: "50px",
        fontWeight: "600",
        fontSize: "16px",
        transition: "all 0.3s ease",
        border: "none",
        cursor: "pointer",
        display: "inline-block"
    },
    ctaSecondary: {
        padding: "16px 40px",
        background: "transparent",
        color: "#0a0a0a",
        textDecoration: "none",
        borderRadius: "50px",
        fontWeight: "600",
        fontSize: "16px",
        transition: "all 0.3s ease",
        border: "2px solid #0a0a0a",
        cursor: "pointer",
        display: "inline-block"
    },
    noProjects: {
        textAlign: "center",
        padding: "60px",
        color: "#666",
        fontSize: "18px"
    },
    // Modal Styles
    modalOverlay: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        padding: "20px",
        animation: "fadeIn 0.3s ease",
        backdropFilter: "blur(5px)"
    },
    modal: {
        backgroundColor: "#fff",
        borderRadius: "24px",
        maxWidth: "700px",
        width: "100%",
        maxHeight: "85vh",
        overflow: "auto",
        position: "relative",
        animation: "fadeInUp 0.4s ease",
        boxShadow: "0 30px 60px rgba(0,0,0,0.3)"
    },
    closeButton: {
        position: "absolute",
        top: "20px",
        right: "20px",
        backgroundColor: "#f5f5f5",
        border: "none",
        fontSize: "24px",
        cursor: "pointer",
        color: "#333",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
        transition: "all 0.2s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },
    modalImageContainer: {
        position: "relative",
        height: "300px",
        overflow: "hidden"
    },
    modalImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover"
    },
    modalImageOverlay: {
        position: "absolute",
        bottom: "20px",
        left: "20px",
        right: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    modalYearBadge: {
        backgroundColor: "#0a0a0a",
        color: "#fff",
        padding: "8px 20px",
        borderRadius: "30px",
        fontSize: "14px",
        fontWeight: "500",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
    },
    modalCategoryBadge: {
        backgroundColor: "rgba(255,255,255,0.95)",
        color: "#0a0a0a",
        padding: "8px 20px",
        borderRadius: "30px",
        fontSize: "14px",
        fontWeight: "500",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
    },
    modalContent: {
        padding: "40px"
    },
    modalTitle: {
        fontSize: "32px",
        fontWeight: "700",
        color: "#0a0a0a",
        margin: "0 0 20px 0",
        lineHeight: "1.2"
    },
    modalDescription: {
        fontSize: "16px",
        color: "#555",
        lineHeight: "1.7",
        margin: "0 0 32px 0"
    },
    modalTechStack: {
        marginBottom: "36px"
    },
    modalSubtitle: {
        fontSize: "18px",
        color: "#0a0a0a",
        margin: "0 0 16px 0",
        fontWeight: "600"
    },
    techTags: {
        display: "flex",
        flexWrap: "wrap",
        gap: "10px"
    },
    modalTechTag: {
        color: "#0a0a0a",
        textDecoration: "none",
        fontSize: "13px",
        padding: "8px 16px",
        backgroundColor: "#f5f5f5",
        borderRadius: "30px",
        fontWeight: "500",
        border: "1px solid #eaeaea",
        transition: "all 0.2s ease"
    },
    modalActions: {
        display: "flex",
        gap: "16px"
    },
    liveDemo: {
        padding: "14px 32px",
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        color: "#fff",
        textDecoration: "none",
        borderRadius: "40px",
        fontWeight: "600",
        fontSize: "15px",
        transition: "all 0.3s ease",
        border: "none",
        cursor: "pointer",
        display: "inline-block"
    },
    sourceCode: {
        padding: "14px 32px",
        backgroundColor: "transparent",
        color: "#0a0a0a",
        textDecoration: "none",
        borderRadius: "40px",
        fontWeight: "600",
        fontSize: "15px",
        border: "2px solid #0a0a0a",
        transition: "all 0.3s ease",
        cursor: "pointer",
        display: "inline-block"
    }
};

export default Projects;