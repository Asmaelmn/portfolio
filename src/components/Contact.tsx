import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { sectionMotion } from '../motion';
import { useParisTime } from '../hooks/useParisTime';
import './Contact.css';

type ContactLink = {
  labelKey: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

const links: ContactLink[] = [
  { labelKey: 'contact.links.email', label: 'Email', value: 'asma.elmouhsine@outlook.com', href: 'mailto:asma.elmouhsine@outlook.com' },
  { labelKey: 'contact.links.phone', label: 'Phone', value: '+33 7 45 65 58 47', href: 'tel:+33745655847' },
  {
    labelKey: 'contact.links.linkedin',
    label: 'LinkedIn',
    value: 'asma-el-mouhsine',
    href: 'https://linkedin.com/in/asma-el-mouhsine',
    external: true,
  },
  {
    labelKey: 'contact.links.github',
    label: 'GitHub',
    value: 'Asmaelmn',
    href: 'https://github.com/Asmaelmn',
    external: true,
  },
];

function Contact() {
  const { t } = useTranslation();
  const parisTime = useParisTime();

  return (
    <motion.section className="content-panel contact-panel" id="contact" {...sectionMotion}>
      <div className="section-heading">
        <p className="section-label">04</p>
        <h2 className="section-title">{t('contact.sectionTitle')}</h2>
      </div>

      <p className="contact-lede">{t('contact.lede', "Let's build something precise together.")}</p>

      <p className="contact-sub">
        {t('contact.sub', 'Open to internships, research-oriented projects, and thoughtful collaborations.')}
      </p>

      <div className="contact-links">
        {links.map((link) => (
          <a
            key={link.labelKey}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
            className="contact-link"
          >
            <span className="contact-link-label">{t(link.labelKey, link.label)}</span>
            <span className="contact-link-value">{link.value}</span>
            <span className="contact-link-arrow" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>

      <div className="contact-footer">
        <span>
          {t('contact.location', 'Paris, France')} — {parisTime}
        </span>
        <span>© {new Date().getFullYear()} Asma El Mouhsine</span>
      </div>
    </motion.section>
  );
}

export default Contact;