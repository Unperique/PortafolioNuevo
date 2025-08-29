import React from 'react';
import { Github, Globe, ExternalLink, Code, Database, Smartphone } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  category: 'web' | 'mobile' | 'backend' | 'fullstack' | 'ai' | 'business';
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "PMU Studio",
      description: "Sitio web completo para estudio de PMU (Permanent Makeup) con múltiples páginas: servicios, costos, cuidados, contacto y quiénes somos. Diseño profesional y responsivo.",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      category: "web",
      githubUrl: "https://github.com/Unperique/PMUStudio",
      liveUrl: "https://unperique.github.io/PMUStudio/"
    },
    {
      id: 2,
      title: "Synthesis SAS",
      description: "Aplicación web empresarial desarrollada con React y Vite. Sistema moderno con Tailwind CSS y configuración de ESLint para aplicaciones de producción.",
      technologies: ["React", "Vite", "Tailwind CSS", "JavaScript", "ESLint"],
      category: "fullstack",
      githubUrl: "https://github.com/Unperique/SynthesisSAS"
    },
    {
      id: 3,
      title: "Control de Horarios",
      description: "Sistema de control y gestión de horarios laborales. Aplicación web para administrar tiempos de trabajo y asistencia del personal.",
      technologies: ["JavaScript", "HTML", "CSS", "Time Management"],
      category: "business",
      githubUrl: "https://github.com/Unperique/Control-Horarios"
    },
    {
      id: 4,
      title: "Reconocimiento de Imágenes",
      description: "Sistema de reconocimiento de imágenes usando computación blanda. Proyecto de inteligencia artificial y procesamiento de señales.",
      technologies: ["Python", "Computer Vision", "AI", "Image Processing"],
      category: "ai",
      githubUrl: "https://github.com/Unperique/ReconocimientoImagenesCompuBlanda"
    },
    {
      id: 5,
      title: "Sistema de Cuentas",
      description: "Aplicación para gestión de cuentas y finanzas personales. Control de ingresos, gastos y balance financiero.",
      technologies: ["JavaScript", "HTML", "CSS", "Financial Management"],
      category: "business",
      githubUrl: "https://github.com/Unperique/Cuentas"
    },
    {
      id: 6,
      title: "Reservas PMU",
      description: "Sistema de reservas para estudio de PMU. Aplicación web para gestionar citas y horarios de clientes.",
      technologies: ["JavaScript", "HTML", "CSS", "Booking System"],
      category: "web",
      githubUrl: "https://github.com/Unperique/ReservasPMU"
    },
    {
      id: 7,
      title: "Sistema de Restaurante",
      description: "Aplicación completa para gestión de restaurante. Incluye menú, pedidos, mesas y administración del negocio.",
      technologies: ["JavaScript", "HTML", "CSS", "Restaurant Management"],
      category: "business",
      githubUrl: "https://github.com/Unperique/Restaurante"
    },
    {
      id: 8,
      title: "Memorama Avanzado",
      description: "Versión mejorada del juego de memoria con funcionalidades avanzadas. Proyecto de práctica de programación JavaScript.",
      technologies: ["JavaScript", "HTML", "CSS", "Game Development"],
      category: "web",
      githubUrl: "https://github.com/Unperique/Memorama-Proyecto-12-"
    },
    {
      id: 9,
      title: "Memorama Navidad",
      description: "Juego de memoria temático de Navidad con diseño atractivo y funcionalidad completa. Incluye sistema de puntuación y animaciones.",
      technologies: ["HTML", "CSS", "JavaScript", "Game Logic"],
      category: "web",
      githubUrl: "https://github.com/Unperique/Memorama-navidad-Proyecto-6-"
    },
    {
      id: 10,
      title: "Trabajadores DANE",
      description: "Sistema de gestión de trabajadores con base de datos y funcionalidades CRUD completas. Aplicación web para administración de personal.",
      technologies: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
      category: "fullstack",
      githubUrl: "https://github.com/Unperique/Trabajadores-dane"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web':
        return <Code size={24} />;
      case 'mobile':
        return <Smartphone size={24} />;
      case 'backend':
        return <Database size={24} />;
      case 'fullstack':
        return <Code size={24} />;
      case 'ai':
        return <Code size={24} />;
      case 'business':
        return <Database size={24} />;
      default:
        return <Code size={24} />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'web':
        return '#3B82F6';
      case 'mobile':
        return '#10B981';
      case 'backend':
        return '#8B5CF6';
      case 'fullstack':
        return '#F59E0B';
      case 'ai':
        return '#EC4899';
      case 'business':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'web':
        return 'Web';
      case 'mobile':
        return 'Mobile';
      case 'backend':
        return 'Backend';
      case 'fullstack':
        return 'Fullstack';
      case 'ai':
        return 'AI/ML';
      case 'business':
        return 'Business';
      default:
        return 'Web';
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2>🚀 Mis Proyectos Destacados</h2>
          <p>Una selección de mis mejores trabajos y aplicaciones desarrolladas</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <div className="project-icon" style={{ backgroundColor: getCategoryColor(project.category) }}>
                  {getCategoryIcon(project.category)}
                </div>
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-category" style={{ color: getCategoryColor(project.category) }}>
                    {getCategoryLabel(project.category)}
                  </span>
                </div>
              </div>
              
              <p className="project-description">
                {project.description}
              </p>
              
              <div className="project-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="technology-tag">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="project-links">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github-link"
                  >
                    <Github size={16} />
                    Ver Código
                  </a>
                )}
                
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link pages-link"
                  >
                    <Globe size={16} />
                    Ver Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <h3>¿Te gusta lo que ves?</h3>
          <p>Estoy disponible para nuevos proyectos y colaboraciones</p>
          <button 
            className="btn btn-primary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Hablemos de tu proyecto
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
