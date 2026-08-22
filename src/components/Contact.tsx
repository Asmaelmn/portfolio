import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { LuMail, LuPhone } from 'react-icons/lu';
import type { IconType } from 'react-icons';
import { sectionMotion } from '../motion';
import { useParisTime } from '../hooks/useParisTime';
import './Contact.css';

type ContactLink = {
  labelKey: string;
  value: string;
  href: string;
  icon: IconType;
  external?: boolean;
};

const links: ContactLink[] = [
  { labelKey: 'contact.links.email', value: 'asma.elmouhsine@outlook.com', href: 'mailto:asma.elmouhsine@outlook.com', icon: LuMail },
  { labelKey: 'contact.links.phone', value: '+33 7 45 65 58 47', href: 'tel:+33745655847', icon: LuPhone },
  {
    labelKey: 'contact.links.linkedin',
    value: 'asma-el-mouhsine',
    href: 'https://linkedin.com/in/asma-el-mouhsine',
    icon: FaLinkedinIn,
    external: true,
  },
  {
    labelKey: 'contact.links.github',
    value: 'Asmaelmn',
    href: 'https://github.com/Asmaelmn',
    icon: FaGithub,
    external: true,
  },
];

function Contact() {
  const { t } = useTranslation();
  const parisTime = useParisTime();

  return (
    <motion.section className="content-panel contact-panel" {...sectionMotion}>
      <div className="section-heading" id="contact">
        <h2 className="section-title">{t('contact.sectionTitle')}</h2>
      </div>

      <p className="contact-sub">
        {t('contact.sub')}
      </p>

      <div className="contact-links">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <a
              key={link.labelKey}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noreferrer' : undefined}
              className="contact-link cursor-surface"
              data-cursor-surface
            >
              <Icon className="contact-link-icon" aria-hidden="true" size={25} strokeWidth={1.65} />
              <span className="contact-link-copy">
                <span className="contact-link-label">{t(link.labelKey)}</span>
                <span className="contact-link-value">{link.value}</span>
              </span>
              <ArrowUpRight className="contact-link-arrow" aria-hidden="true" size={20} strokeWidth={1.7} />
            </a>
          );
        })}
      </div>

      <div className="contact-footer">
        <span>
          {t('contact.location')} — {parisTime}
        </span>
        <span>© {new Date().getFullYear()} Asma El Mouhsine</span>
      </div>
    </motion.section>
  );
}

export default Contact;
