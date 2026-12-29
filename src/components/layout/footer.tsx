import { brand, footerGroups, socialMarks } from '../../content/site';
import { ContactForms } from '../forms/forms';
import { ButtonLink } from '../ui/ui';
import { Logo } from '../ui/logo';
import { logoSource } from '../ui/site-assets';

const homeGroups = [
  { title: 'Services', links: [
    ['Custom Software Development', '/capabilities/custom-software'],
    ['AI & Automation', '/capabilities/ai-and-automation'],
    ['SaaS Development', '/capabilities/saas-products'],
    ['ERP & CRM Solutions', '/capabilities/erp-and-crm'],
    ['Web Development', '/capabilities/websites-and-digital-platforms'],
  ] },
  { title: 'Company', links: [['About Us', '/about'], ['Our Partners', '/partners'], ['Careers', '/careers'], ['Contact Us', '/contact']] },
  { title: 'Resources', links: [['FAQs', '/capabilities/erp-and-crm#capabilities--erp-and-crm-2']] },
];

export function SiteFooter({ home = false }: { home?: boolean }) {
  return <footer className="section section--medium scheme-dark">
    <div className="site-container footer-layout">
      <div className="footer-intro">
        <Logo src={logoSource()} footer />
        {home ? <>
          <p>Vector Space Dynamics is a software engineering company specialising in custom software development, AI automation, SaaS products and enterprise systems integration.</p>
          <div className="footer-signup"><h2>Have a project in mind?</h2>
            <p>Leave your email and our team will get in touch to discuss your requirements.</p>
            <ButtonLink href="#project-enquiry">Get in touch</ButtonLink></div>
        </> : <><div className="footer-socials">
          {socialMarks.map(({ label, src }) => <span key={label} aria-label={label} role="img">
            {/* These are the captured icons. The source anchors have no destination. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" width={24} height={24} />
          </span>)}
        </div>
        <div className="footer-signup">
          <p>{brand.signupCopy}</p>
          <ContactForms kind="footer" />
        </div></>}
      </div>
      <nav className="footer-groups" aria-label={brand.footerLabel}>
        {(home ? homeGroups : footerGroups).map(({ title, links }) => <div key={title}>
          <h2>{title}</h2>
          <ul>{links.map(([text, href]) => <li key={text}><a href={href}>{text}</a></li>)}</ul>
        </div>)}
      </nav>
      <div className="footer-bottom">
        <span>{home && `© ${new Date().getFullYear()} `}{brand.copyright}</span>
        {!home && <span className="footer-legal">{footerGroups[2].links.map(([label]) => <span key={label}>{label}</span>)}</span>}
      </div>
    </div>
  </footer>;
}
