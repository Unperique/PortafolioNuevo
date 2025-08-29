# 🚀 Portafolio Personal - Andres Felipe Morales

Un portafolio moderno, responsive y profesional que muestra mis habilidades como desarrollador Fullstack & Software, con un diseño atractivo y código limpio.

## ✨ Características

- 🎯 **Portafolio Personal**: Diseñado específicamente para mostrar mis proyectos y habilidades
- 📱 **Diseño Responsive**: Funciona perfectamente en todos los dispositivos
- 🎨 **UI Moderna**: Interfaz atractiva con gradientes, animaciones y efectos visuales
- ⚡ **Rendimiento Optimizado**: Carga rápida y eficiente
- 📧 **Formulario de Contacto Funcional**: Integrado con EmailJS para comunicación directa
- 🔗 **Enlaces a Proyectos**: Acceso directo a repositorios y demos en vivo
- 📱 **Integración WhatsApp**: Contacto directo a través de WhatsApp

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca de interfaz de usuario moderna
- **TypeScript** - Tipado estático para mayor robustez y mantenibilidad
- **CSS3** - Estilos modernos con variables CSS, gradientes y animaciones
- **Lucide React** - Iconos modernos y ligeros

### Backend & Integración
- **EmailJS** - Servicio de envío de emails desde el frontend
- **Node.js** - Entorno de ejecución JavaScript
- **PHP** - Lenguaje de programación del lado del servidor

### Herramientas & DevOps
- **Git & GitHub** - Control de versiones y despliegue
- **ESLint** - Linting de código para mantener calidad
- **Vite** - Herramienta de build rápida

## 🚀 Instalación

1. **Clona el repositorio:**
   ```bash
   git clone <tu-repositorio>
   cd portafolio
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   npm start
   ```

4. **Abre tu navegador en:**
   ```
   http://localhost:3000
   ```

## 📖 Uso

El portafolio es una aplicación de página única (SPA) que incluye:

1. **Header**: Navegación principal con enlaces a secciones
2. **Hero**: Sección principal con introducción personal
3. **About**: Información sobre mi experiencia y trayectoria
4. **Skills**: Habilidades técnicas y blandas
5. **Projects**: Proyectos destacados con enlaces a GitHub
6. **Contact**: Formulario de contacto funcional
7. **Footer**: Enlaces sociales y copyright

## 🔧 Configuración de EmailJS

Para que el formulario de contacto funcione correctamente:

1. **Crea una cuenta** en [EmailJS](https://www.emailjs.com/)
2. **Configura un servicio** de email (Gmail, Outlook, etc.)
3. **Crea una plantilla** de email
4. **Actualiza las claves** en `src/services/emailService.ts`:
   ```typescript
   const EMAILJS_CONFIG = {
     serviceId: 'tu-service-id',
     templateId: 'tu-template-id',
     publicKey: 'tu-public-key',
   };
   ```

## 📱 Secciones del Portafolio

### Hero Section
- **Nombre**: Andres Felipe Morales
- **Rol**: Desarrollador Fullstack & Software
- **Estadísticas**: 49+ Repositorios, 3+ Años de Experiencia, 100% Compromiso

### About Section
- **Experiencia Profesional**: Timeline detallado de roles y responsabilidades
- **Características**: Aprendizaje Rápido, Calidad, Pasión por la tecnología

### Skills Section
- **Frontend**: HTML5 & CSS3, JavaScript (ES6+), React, Vite, Tailwind CSS
- **Backend**: PHP, Node.js, Python, MySQL, REST APIs
- **AI & ML**: Computer Vision, Image Processing, Python Libraries
- **Herramientas**: Git & GitHub, ESLint, Project Management

### Projects Section
Proyectos destacados incluyen:
- **PMU Studio** - Con demo en GitHub Pages
- **Synthesis SAS** - Sistema empresarial
- **Control de Horarios** - Aplicación de gestión
- **Reconocimiento de Imágenes** - Proyecto de IA
- **Sistema de Cuentas** - Aplicación financiera
- **Reservas PMU** - Sistema de reservas
- **Sistema de Restaurante** - Gestión de restaurante
- **Memorama Avanzado** - Juego educativo
- **Memorama Navidad** - Versión temática
- **Trabajadores DANE** - Sistema de gestión

## 🎯 Características Técnicas

- **Arquitectura Componente**: Estructura modular y reutilizable
- **Estado Local**: Gestión de estado con React Hooks
- **CSS Variables**: Sistema de diseño consistente
- **Animaciones**: Transiciones suaves y efectos visuales
- **Responsive Design**: Adaptable a todos los tamaños de pantalla

## 🚀 Despliegue

### Build para producción:
```bash
npm run build
```

### Desplegar en GitHub Pages:
1. Haz build del proyecto
2. Sube la carpeta `build` a tu repositorio
3. Configura GitHub Pages en la rama `gh-pages`

### Desplegar en Netlify/Vercel:
1. Conecta tu repositorio
2. Configura el comando de build: `npm run build`
3. Configura la carpeta de salida: `build`

## 📧 Contacto

- **Email**: andresfelipemoralesmejia@gmail.com
- **Teléfono**: +57 300 615 7904 (Colombia)
- **GitHub**: [@Unperique](https://github.com/Unperique)
- **LinkedIn**: [Andres Felipe Morales](https://www.linkedin.com/in/andres-felipe-morales-20b944213/)
- **WhatsApp**: [Contacto directo](https://wa.me/573006157904)

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si tienes ideas para mejorar el portafolio:

1. Haz fork del proyecto
2. Crea una rama para tu feature
3. Haz commit de tus cambios
4. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- **React** por ser una biblioteca increíble
- **EmailJS** por el servicio de emails
- **Lucide** por los iconos hermosos
- **Comunidad open source** por todas las herramientas utilizadas

---

¡Gracias por visitar mi portafolio! 🌟

*Desarrollado con ❤️ por Andres Felipe Morales*
