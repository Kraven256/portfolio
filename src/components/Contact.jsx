import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState(''); // 'success' or 'error'

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage('');
    setStatusType('');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatusMessage('Email service is not fully configured in the environment.');
      setStatusType('error');
      setIsSending(false);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setStatusMessage('Thank you! Your message has been sent successfully.');
        setStatusType('success');
        formRef.current.reset();
      })
      .catch((error) => {
        setStatusMessage('Failed to send the message. Please try again later.');
        setStatusType('error');
        console.error('EmailJS Send Error:', error);
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section className="contact container" id="contact">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Get In Touch
      </motion.h2>

      <div className="contact-content">
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>Let's talk about your next project</h3>
          <p className="contact-desc">
            I'm currently open for new opportunities. Whether you have a question or just want to say hi, 
            I'll try my best to get back to you!
          </p>

          <div className="contact-details">
            <a href="mailto:bautureagan@gmail.com" className="contact-item">
              <div className="contact-icon"><Mail size={20} /></div>
              <span>bautureagan@gmail.com</span>
            </a>
            <a href="https://wa.me/256745850196" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon"><FaWhatsapp size={20} /></div>
              <span>WhatsApp: 0745850196</span>
            </a>
            <div className="contact-item">
              <div className="contact-icon"><MapPin size={20} /></div>
              <span>Uganda</span>
            </div>
          </div>
        </motion.div>

        <motion.form 
          ref={formRef}
          onSubmit={sendEmail}
          className="contact-form glass-panel"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="john@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="How can I help you?" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary submit-btn" disabled={isSending}>
            {isSending ? 'Sending...' : 'Send Message'}
          </button>

          {statusMessage && (
            <div className={`form-status ${statusType}`}>
              {statusMessage}
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
