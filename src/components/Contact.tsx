import { useTranslation } from 'react-i18next';
import './Contact.css';

function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact">
      <h2 className="section-title">{t('contact.sectionTitle')}</h2>
      <div className="contact-links">
        <a href="mailto:asma.elmouhsine@outlook.com">asma.elmouhsine@outlook.com</a>
        <a href="tel:+33745655847">+33 7 45 65 58 47</a>
        <a href="https://linkedin.com/in/asma-el-mouhsine" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/Asmaelmn" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  );
}

export default Contact;