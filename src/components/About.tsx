import React from 'react';
import { Code, Palette, Zap, Users, Award, Coffee } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Code size={24} />,
      title: "Código Limpio",
      description: "Escribo código mantenible, legible y siguiendo las mejores prácticas de la industria."
    },
    {
      icon: <Palette size={24} />,
      title: "Diseño UX/UI",
      description: "Creo interfaces intuitivas y experiencias de usuario excepcionales con diseño responsivo."
    },
    {
      icon: <Zap size={24} />,
      title: "Aprendizaje Rápido",
      description: "Me adapto rápidamente a nuevas tecnologías como React, Vite, Tailwind CSS y Python."
    },
    {
      icon: <Users size={24} />,
      title: "Trabajo en Equipo",
      description: "Colaboro efectivamente con otros desarrolladores y equipos multidisciplinarios."
    },
    {
      icon: <Award size={24} />,
      title: "Calidad",
      description: "Mantengo altos estándares de calidad en todos mis proyectos, desde sitios web hasta aplicaciones empresariales."
    },
    {
      icon: <Coffee size={24} />,
      title: "Pasión",
      description: "Me apasiona la tecnología, los deportes, la IA y resolver problemas complejos de negocio."
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2>Sobre Mí</h2>
          <p>Conoce más sobre mi experiencia y enfoque de desarrollo</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className="about-intro">
              <h3>Desarrollador Fullstack & Software</h3>
              <p>
                Soy Andres Felipe Morales, un desarrollador de software apasionado por la tecnología 
                con más de 3 años de experiencia creando aplicaciones web, sistemas empresariales y 
                soluciones de inteligencia artificial. Me especializo en HTML, CSS, JavaScript, PHP, 
                React y Python, pero siempre estoy explorando nuevas tecnologías como Vite, Tailwind CSS 
                y herramientas de IA para expandir mis habilidades.
              </p>
              <p>
                Mi enfoque se centra en escribir código limpio y eficiente, crear experiencias de usuario 
                excepcionales y construir soluciones que resuelvan problemas reales de negocio. 
                Creo en la importancia del trabajo en equipo, el aprendizaje continuo y la innovación tecnológica.
              </p>
            </div>

            <div className="about-experience">
              <h4>Experiencia Profesional</h4>
              <div className="experience-timeline">
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h5>Desarrollador Fullstack</h5>
                    <p className="company">Empresa Actual • 2023 - Presente</p>
                    <p>Desarrollo de aplicaciones web completas usando React, Vite, Tailwind CSS, PHP y JavaScript. Implementación de sistemas empresariales y mejores prácticas de desarrollo.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h5>Desarrollador Web & AI</h5>
                    <p className="company">Empresa Anterior • 2021 - 2023</p>
                    <p>Desarrollé sitios web responsivos, sistemas de gestión empresarial y proyectos de inteligencia artificial usando Python, JavaScript, HTML, CSS y PHP.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h5>Desarrollador Junior</h5>
                    <p className="company">Primera Empresa • 2020 - 2021</p>
                    <p>Comencé mi carrera desarrollando interfaces de usuario con HTML, CSS y JavaScript vanilla. Aprendizaje de PHP, bases de datos y lógica de negocio.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-features">
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about-cta">
          <h3>¿Te gusta lo que ves?</h3>
          <p>Estoy siempre abierto a nuevas oportunidades y proyectos interesantes</p>
          <button className="btn btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Hablemos
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
