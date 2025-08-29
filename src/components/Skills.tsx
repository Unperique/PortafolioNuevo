import React from 'react';
import { 
  Code, 
  Database, 
  Cloud, 
  Smartphone, 
  Palette, 
  Zap,
  TrendingUp,
  Shield
} from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code size={32} />,
      skills: [
        { name: "HTML5 & CSS3", level: 95, color: "#E34F26" },
        { name: "JavaScript (ES6+)", level: 90, color: "#F7DF1E" },
        { name: "React", level: 85, color: "#61DAFB" },
        { name: "Vite", level: 80, color: "#646CFF" },
        { name: "Tailwind CSS", level: 85, color: "#06B6D4" },
        { name: "Responsive Design", level: 90, color: "#3B82F6" }
      ]
    },
    {
      title: "Backend Development",
      icon: <Database size={32} />,
      skills: [
        { name: "PHP", level: 85, color: "#777BB4" },
        { name: "Node.js", level: 80, color: "#339933" },
        { name: "Python", level: 75, color: "#3776AB" },
        { name: "MySQL", level: 80, color: "#4479A1" },
        { name: "REST APIs", level: 85, color: "#FF6B6B" }
      ]
    },
    {
      title: "AI & Machine Learning",
      icon: <Cloud size={32} />,
      skills: [
        { name: "Computer Vision", level: 70, color: "#FF6B6B" },
        { name: "Image Processing", level: 75, color: "#8B5CF6" },
        { name: "AI/ML", level: 70, color: "#EC4899" },
        { name: "Python Libraries", level: 75, color: "#3776AB" }
      ]
    },
    {
      title: "Business & Tools",
      icon: <Smartphone size={32} />,
      skills: [
        { name: "Git & GitHub", level: 90, color: "#F05032" },
        { name: "ESLint", level: 75, color: "#4B32C3" },
        { name: "Project Management", level: 80, color: "#10B981" },
        { name: "Business Logic", level: 85, color: "#F59E0B" }
      ]
    }
  ];

  const softSkills = [
    { name: "Comunicación", icon: <TrendingUp size={20} />, description: "Comunico ideas técnicas de manera clara" },
    { name: "Resolución de Problemas", icon: <Zap size={20} />, description: "Enfoque analítico para desafíos complejos" },
    { name: "Trabajo en Equipo", icon: <Shield size={20} />, description: "Colaboración efectiva en proyectos multidisciplinarios" },
    { name: "Aprendizaje Continuo", icon: <TrendingUp size={20} />, description: "Siempre explorando nuevas tecnologías" }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <h2>Habilidades Técnicas</h2>
          <p>Mi conjunto de herramientas y tecnologías para crear soluciones excepcionales</p>
        </div>

        <div className="skills-content">
          <div className="technical-skills">
            {skillCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="skill-category">
                <div className="category-header">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h3>{category.title}</h3>
                </div>
                
                <div className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="skill-item">
                      <div className="skill-info">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ 
                            width: `${skill.level}%`,
                            backgroundColor: skill.color
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="soft-skills">
            <h3>Habilidades Blandas</h3>
            <div className="soft-skills-grid">
              {softSkills.map((skill, index) => (
                <div key={index} className="soft-skill-card">
                  <div className="soft-skill-icon">
                    {skill.icon}
                  </div>
                  <h4>{skill.name}</h4>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="skills-cta">
          <h3>¿Buscas un desarrollador con estas habilidades?</h3>
          <p>Estoy disponible para proyectos freelance y oportunidades laborales</p>
          <div className="cta-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contratar
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Proyectos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
