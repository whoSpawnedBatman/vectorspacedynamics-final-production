import { brand } from '../../content/site';
import { CookiePreferencesLink } from '../consent/cookie-consent';
import { ButtonLink } from '../ui/ui';
import { Logo } from '../ui/logo';
import { logoSource } from '../ui/site-assets';

const navigationGroups = [
  { title: 'Services', links: [
    ['Custom Software Development', '/services/custom-software-development'],
    ['AI & Automation', '/services/ai-automation'],
    ['SaaS Development', '/services/saas-development'],
    ['ERP & CRM Solutions', '/services/erp-crm'],
    ['Web Development', '/services/web-development'],
  ] },
  { title: 'Company', links: [['About Us', '/about'], ['Our Partners', '/partners'], ['Careers', '/careers'], ['Contact Us', '/contact']] },
  { title: 'Resources', links: [['Selected work', '/selected-work'], ['Research', '/research']] },
];

export function SiteFooter({ enquiryHref = '/contact' }: { enquiryHref?: string }) {
  return <footer className="section section--medium scheme-dark">
    <div className="site-container footer-layout">
      <div className="footer-intro">
        <Logo src={logoSource()} footer />
        <p>Vector Space Dynamics is a software engineering company specialising in custom software development, AI automation, SaaS products and enterprise systems integration.</p>
        <div className="footer-signup">
          <h2>Have a project in mind?</h2>
          <p>Tell us what you want to build and we’ll help you scope the first step.</p>
          <ButtonLink href={enquiryHref}>Get in touch</ButtonLink>
        </div>
      </div>
      <nav className="footer-groups" aria-label={brand.footerLabel}>
        {navigationGroups.map(({ title, links }) => <div key={title}>
          <h2>{title}</h2>
          <ul>{links.map(([text, href]) => <li key={text}><a href={href}>{text}</a></li>)}</ul>
        </div>)}
      </nav>
      <div className="footer-bottom">
        <span>{`© ${new Date().getFullYear()} `}{brand.copyright}</span>
        <span className="footer-legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms and Conditions</a>
          <CookiePreferencesLink />
        </span>
      </div>
    </div>
  </footer>;
}
