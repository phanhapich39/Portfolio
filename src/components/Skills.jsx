import React, { useState } from "react";

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const [hoveredSkill, setHoveredSkill] = useState(null);

    const skillCategories = [
        { id: "all", label: "All Skills", icon: "⭐" },
        { id: "frontend", label: "Frontend", icon: "🎨" },
        { id: "backend", label: "Backend", icon: "⚙️" },
        { id: "tools", label: "Tools", icon: "🔧" }
    ];

    const skills = [
        // Frontend Skills
        { 
            id: 1, 
            name: "HTML5", 
            level: 95, 
            category: "frontend",
            icon: "🌐",
            color: "#E34F26",
            description: "Semantic HTML, Accessibility, SEO best practices"
        },
        { 
            id: 2, 
            name: "CSS3", 
            level: 90, 
            category: "frontend",
            icon: "🎨",
            color: "#1572B6",
            description: "Flexbox, Grid, Animations, Responsive Design"
        },
        { 
            id: 3, 
            name: "JavaScript", 
            level: 92, 
            category: "frontend",
            icon: "⚡",
            color: "#F7DF1E",
            description: "ES6+, DOM Manipulation, Async/Await, OOP"
        },
        { 
            id: 4, 
            name: "React", 
            level: 90, 
            category: "frontend",
            icon: "⚛️",
            color: "#61DAFB",
            description: "Hooks, Context, Redux, Next.js"
        },
        { 
            id: 5, 
            name: "TypeScript", 
            level: 85, 
            category: "frontend",
            icon: "📘",
            color: "#3178C6",
            description: "Types, Interfaces, Generics, Advanced Types"
        },
        { 
            id: 6, 
            name: "Tailwind CSS", 
            level: 88, 
            category: "frontend",
            icon: "🎨",
            color: "#06B6D4",
            description: "Utility classes, Custom configurations"
        },
        
        // Backend Skills
        { 
            id: 7, 
            name: "Node.js", 
            level: 85, 
            category: "backend",
            icon: "🚀",
            color: "#339933",
            description: "Express.js, REST APIs, Authentication"
        },
        { 
            id: 8, 
            name: "Python", 
            level: 80, 
            category: "backend",
            icon: "🐍",
            color: "#3776AB",
            description: "Django, Flask, Data Processing"
        },
        { 
            id: 9, 
            name: "PHP", 
            level: 75, 
            category: "backend",
            icon: "🐘",
            color: "#777BB4",
            description: "Laravel, WordPress Development"
        },
        { 
            id: 10, 
            name: "MongoDB", 
            level: 82, 
            category: "backend",
            icon: "🍃",
            color: "#47A248",
            description: "Database Design, Aggregation, Mongoose"
        },
        { 
            id: 11, 
            name: "MySQL", 
            level: 85, 
            category: "backend",
            icon: "🗄️",
            color: "#4479A1",
            description: "Queries, Relationships, Optimization"
        },
        { 
            id: 12, 
            name: "PostgreSQL", 
            level: 80, 
            category: "backend",
            icon: "🐘",
            color: "#336791",
            description: "Advanced Queries, JSON, Performance"
        },
        
        // Tools & Others
        { 
            id: 13, 
            name: "Git", 
            level: 90, 
            category: "tools",
            icon: "📦",
            color: "#F05032",
            description: "Version Control, GitHub, GitFlow"
        },
        { 
            id: 14, 
            name: "Docker", 
            level: 75, 
            category: "tools",
            icon: "🐳",
            color: "#2496ED",
            description: "Containerization, Docker Compose"
        },
        { 
            id: 15, 
            name: "Figma", 
            level: 85, 
            category: "tools",
            icon: "🎨",
            color: "#F24E1E",
            description: "UI/UX Design, Prototyping, Collaboration"
        },
        { 
            id: 16, 
            name: "VS Code", 
            level: 95, 
            category: "tools",
            icon: "💻",
            color: "#007ACC",
            description: "Extensions, Debugging, Productivity"
        },
        { 
            id: 17, 
            name: "Postman", 
            level: 88, 
            category: "tools",
            icon: "📮",
            color: "#FF6C37",
            description: "API Testing, Automation, Collections"
        },
        { 
            id: 18, 
            name: "Jest", 
            level: 80, 
            category: "tools",
            icon: "🧪",
            color: "#C21325",
            description: "Unit Testing, Integration Tests, Mocking"
        }
    ];

    // Filter skills based on category
    const filteredSkills = activeCategory === "all" 
        ? skills 
        : skills.filter(skill => skill.category === activeCategory);

    // Group skills by proficiency
    const expertSkills = filteredSkills.filter(skill => skill.level >= 90);
    const advancedSkills = filteredSkills.filter(skill => skill.level >= 80 && skill.level < 90);
    const intermediateSkills = filteredSkills.filter(skill => skill.level < 80);

    return (
        <section className="skills-section" style={styles.section} id="skills">
            <div style={styles.container}>
                {/* Header */}
                <div style={styles.header}>
                    <span style={styles.sectionLabel}>MY EXPERTISE</span>
                    <h1 style={styles.title}>
                        Technical <span style={styles.gradientText}>Skills</span>
                    </h1>
                    <p style={styles.description}>
                        I've worked with a variety of technologies and tools. Here's a comprehensive 
                        overview of my technical skills and proficiency levels.
                    </p>
                </div>

                {/* Category Filters */}
                <div style={styles.categories}>
                    {skillCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            style={{
                                ...styles.categoryButton,
                                ...(activeCategory === category.id ? styles.activeCategory : {})
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <span style={styles.categoryIcon}>{category.icon}</span>
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <div style={styles.skillsGrid}>
                    {filteredSkills.map((skill) => (
                        <div
                            key={skill.id}
                            style={{
                                ...styles.skillCard,
                                ...(hoveredSkill === skill.id ? styles.skillCardHover : {})
                            }}
                            onMouseEnter={() => setHoveredSkill(skill.id)}
                            onMouseLeave={() => setHoveredSkill(null)}
                        >
                            <div style={styles.skillHeader}>
                                <span style={styles.skillIcon}>{skill.icon}</span>
                                <h3 style={styles.skillName}>{skill.name}</h3>
                            </div>
                            
                            <div style={styles.progressContainer}>
                                <div style={styles.progressBarContainer}>
                                    <div 
                                        style={{
                                            ...styles.progressBar,
                                            width: `${skill.level}%`,
                                            backgroundColor: skill.color,
                                            ...(hoveredSkill === skill.id ? {
                                                boxShadow: `0 0 20px ${skill.color}80`
                                            } : {})
                                        }}
                                    >
                                        <span style={styles.progressTooltip}>{skill.level}%</span>
                                    </div>
                                </div>
                            </div>
                            
                            <p style={styles.skillDescription}>{skill.description}</p>
                            
                            <div style={styles.skillFooter}>
                                <span style={styles.skillLevel}>
                                    {skill.level >= 90 ? 'Expert' : 
                                     skill.level >= 80 ? 'Advanced' : 'Intermediate'}
                                </span>
                                <span style={styles.skillCategory}>{skill.category}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Proficiency Overview */}
                <div style={styles.overviewContainer}>
                    <h3 style={styles.overviewTitle}>Proficiency Overview</h3>
                    <div style={styles.overviewGrid}>
                        {/* Expert Skills */}
                        {expertSkills.length > 0 && (
                            <div style={styles.overviewCard}>
                                <h4 style={styles.overviewCardTitle}>
                                    <span style={styles.overviewIcon}>🏆</span> Expert
                                </h4>
                                <div style={styles.overviewTags}>
                                    {expertSkills.map(skill => (
                                        <span key={skill.id} style={styles.overviewTag}>
                                            {skill.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Advanced Skills */}
                        {advancedSkills.length > 0 && (
                            <div style={styles.overviewCard}>
                                <h4 style={styles.overviewCardTitle}>
                                    <span style={styles.overviewIcon}>📈</span> Advanced
                                </h4>
                                <div style={styles.overviewTags}>
                                    {advancedSkills.map(skill => (
                                        <span key={skill.id} style={styles.overviewTag}>
                                            {skill.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Intermediate Skills */}
                        {intermediateSkills.length > 0 && (
                            <div style={styles.overviewCard}>
                                <h4 style={styles.overviewCardTitle}>
                                    <span style={styles.overviewIcon}>📚</span> Intermediate
                                </h4>
                                <div style={styles.overviewTags}>
                                    {intermediateSkills.map(skill => (
                                        <span key={skill.id} style={styles.overviewTag}>
                                            {skill.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Additional Skills */}
                <div style={styles.additionalSkills}>
                    <h3 style={styles.additionalTitle}>Additional Skills & Interests</h3>
                    <div style={styles.additionalGrid}>
                        {[
                            "UI/UX Design", "Responsive Design", "Performance Optimization",
                            "SEO", "Web Accessibility", "Agile/Scrum", "Team Leadership",
                            "Code Review", "Technical Writing", "Problem Solving",
                            "Communication", "Project Management"
                        ].map((skill, index) => (
                            <span key={index} style={styles.additionalTag}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Custom CSS */}
            <style>
                {`
                    @keyframes progressFill {
                        from { width: 0; }
                        to { width: var(--target-width); }
                    }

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

                    @media (max-width: 992px) {
                        .skillsGrid {
                            grid-template-columns: repeat(2, 1fr) !important;
                        }
                        
                        .overviewGrid {
                            grid-template-columns: 1fr !important;
                        }
                    }

                    @media (max-width: 576px) {
                        .skillsGrid {
                            grid-template-columns: 1fr !important;
                        }
                        
                        .categories {
                            flex-wrap: wrap !important;
                        }
                        
                        .title {
                            font-size: 40px !important;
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
    container: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 24px"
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
    categories: {
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        marginBottom: "50px"
    },
    categoryButton: {
        padding: "12px 25px",
        border: "1px solid #e0e0e0",
        borderRadius: "40px",
        backgroundColor: "#fff",
        color: "#555",
        fontSize: "16px",
        fontWeight: "500",
        cursor: "pointer",
        transition: "all 0.3s ease",
        display: "flex",
        alignItems: "center",
        gap: "8px"
    },
    categoryIcon: {
        fontSize: "18px"
    },
    activeCategory: {
        background: "linear-gradient(135deg, #00c8ff, #ff00fb)",
        borderColor: "transparent",
        color: "#fff",
        boxShadow: "0 5px 15px rgba(255,0,251,0.2)"
    },
    skillsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "25px",
        marginBottom: "60px"
    },
    skillCard: {
        backgroundColor: "#fff",
        borderRadius: "20px",
        padding: "25px",
        border: "1px solid #eaeaea",
        transition: "all 0.3s ease",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        animation: "fadeInUp 0.6s ease"
    },
    skillCardHover: {
        transform: "translateY(-5px)",
        boxShadow: "0 20px 30px rgba(0,0,0,0.1)",
        borderColor: "#ff00fb"
    },
    skillHeader: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "15px"
    },
    skillIcon: {
        fontSize: "28px",
        width: "45px",
        height: "45px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        borderRadius: "12px"
    },
    skillName: {
        fontSize: "18px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: 0
    },
    progressContainer: {
        marginBottom: "15px"
    },
    progressBarContainer: {
        width: "100%",
        height: "8px",
        backgroundColor: "#f0f0f0",
        borderRadius: "10px",
        overflow: "visible",
        position: "relative"
    },
    progressBar: {
        height: "100%",
        borderRadius: "10px",
        transition: "width 1s ease, box-shadow 0.3s ease",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end"
    },
    progressTooltip: {
        position: "absolute",
        right: "0",
        top: "-25px",
        backgroundColor: "#0a0a0a",
        color: "#fff",
        padding: "3px 8px",
        borderRadius: "5px",
        fontSize: "11px",
        fontWeight: "600",
        opacity: 0,
        transition: "opacity 0.3s ease",
        pointerEvents: "none"
    },
    skillDescription: {
        fontSize: "13px",
        color: "#666",
        lineHeight: "1.6",
        margin: "0 0 15px 0",
        minHeight: "40px"
    },
    skillFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "auto"
    },
    skillLevel: {
        fontSize: "12px",
        fontWeight: "600",
        padding: "4px 10px",
        backgroundColor: "#f5f5f5",
        borderRadius: "20px",
        color: "#555"
    },
    skillCategory: {
        fontSize: "12px",
        color: "#999",
        textTransform: "capitalize"
    },
    // Overview Section
    overviewContainer: {
        marginBottom: "60px"
    },
    overviewTitle: {
        fontSize: "28px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 30px 0",
        textAlign: "center"
    },
    overviewGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "25px"
    },
    overviewCard: {
        backgroundColor: "#f9f9f9",
        borderRadius: "20px",
        padding: "25px"
    },
    overviewCardTitle: {
        fontSize: "18px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 15px 0",
        display: "flex",
        alignItems: "center",
        gap: "8px"
    },
    overviewIcon: {
        fontSize: "22px"
    },
    overviewTags: {
        display: "flex",
        flexWrap: "wrap",
        gap: "8px"
    },
    overviewTag: {
        padding: "6px 14px",
        backgroundColor: "#fff",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "500",
        color: "#555",
        border: "1px solid #eaeaea",
        transition: "all 0.3s ease",
        cursor: "pointer"
    },
    // Additional Skills
    additionalSkills: {
        backgroundColor: "#f9f9f9",
        borderRadius: "30px",
        padding: "40px",
        textAlign: "center"
    },
    additionalTitle: {
        fontSize: "24px",
        fontWeight: "600",
        color: "#0a0a0a",
        margin: "0 0 25px 0"
    },
    additionalGrid: {
        display: "flex",
        flexWrap: "wrap",
        gap: "12px",
        justifyContent: "center"
    },
    additionalTag: {
        padding: "8px 18px",
        backgroundColor: "#fff",
        borderRadius: "30px",
        fontSize: "14px",
        fontWeight: "500",
        color: "#555",
        border: "1px solid #eaeaea",
        transition: "all 0.3s ease",
        cursor: "pointer",
        boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
    }
};

export default Skills;