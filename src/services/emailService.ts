import emailjs from '@emailjs/browser';

// Configuración de EmailJS

const EMAILJS_CONFIG = {
  serviceId: 'service_senlcjp', 
  templateId: 'template_96j920q', 
  publicKey: 'RtqYS3FVVwQ5FIGQO', 
};

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export class EmailService {
  static async sendContactEmail(formData: ContactFormData): Promise<boolean> {
    try {
      // Inicializar EmailJS
      emailjs.init(EMAILJS_CONFIG.publicKey);

      // Enviar email usando EmailJS
      const response = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'andresfelipemoralesmejia@gmail.com',
        },
        EMAILJS_CONFIG.publicKey
      );

      // Email enviado exitosamente
      return true;
    } catch (error) {
      console.error('Error al enviar email:', error);
      return false;
    }
  }

  // Método alternativo usando un servicio de backend
  static async sendContactEmailBackend(formData: ContactFormData): Promise<boolean> {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          to: 'andresfelipemoralesmejia@gmail.com'
        }),
      });

      if (response.ok) {
        return true;
      } else {
        throw new Error('Error en la respuesta del servidor');
      }
    } catch (error) {
      console.error('Error al enviar email:', error);
      return false;
    }
  }
}
