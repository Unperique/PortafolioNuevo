import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hola, soy <span className="highlight">Andres Felipe Morales</span>
            </h1>
            <h2 className="hero-subtitle">
              Desarrollador <span className="typing-text">Fullstack</span> & Software
            </h2>
            <p className="hero-description">
              Desarrollador de software apasionado por la tecnología, con habilidades de trabajo en equipo 
              y aprendizaje rápido. Especializado en crear soluciones web modernas y eficientes.
            </p>
            
            <div className="hero-actions">
              <button 
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                Ver Mis Proyectos
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                Contactar
              </button>
              <a 
                href="/cv.pdf" 
                className="btn btn-outline"
                download
              >
                <Download size={18} />
                Descargar CV
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">49+</span>
                <span className="stat-label">Repositorios</span>
              </div>
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Años de Experiencia</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Compromiso</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <div className="code-window">
                <div className="window-header">
                  <div className="window-buttons">
                    <span className="btn-red"></span>
                    <span className="btn-yellow"></span>
                    <span className="btn-green"></span>
                  </div>
                  <span className="window-title">developer.ts</span>
                </div>
                <div className="window-content">
                  <pre className="code-preview">
{`const Developer = {
  name: "Andres Felipe Morales",
  role: "Fullstack Developer",
  location: "Colombia",
  skills: ["PHP", "JavaScript", "React", "Node.js"],
  strengths: ["Teamwork", "Quick Learning", "Sports"],
  passion: "Technology & Innovation"
};`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <button 
            className="scroll-indicator"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to next section"
          >
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
