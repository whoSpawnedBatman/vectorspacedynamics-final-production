import { brand, footerGroups, socialMarks } from '../../content/site';
import { ContactForms } from '../forms/forms';
import { Logo } from '../ui/logo';
import { logoSource } from '../ui/site-assets';

export function SiteFooter() {
  return <footer className="section section--medium scheme-dark">
    <div className="site-container footer-layout">
      <div className="footer-intro">
        <Logo src={logoSource()} footer />
        <div className="footer-socials">
          {socialMarks.map(({ label, src }) => <span key={label} aria-label={label} role="img">
            {/* These are the captured icons. The source anchors have no destination. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" width={24} height={24} />
          </span>)}
        </div>
        <div className="footer-signup">
          <p>{brand.signupCopy}</p>
          <ContactForms kind="footer" />
        </div>
      </div>
      <nav className="footer-groups" aria-label={brand.footerLabel}>
        {footerGroups.map(({ title, links }) => <div key={title}>
          <h2>{title}</h2>
          <ul>{links.map(([text, href]) => <li key={text}><a href={href}>{text}</a></li>)}</ul>
        </div>)}
      </nav>
      <div className="footer-bottom">
        <span>{brand.copyright}</span>
        <span className="footer-legal">{footerGroups[2].links.map(([label]) => <span key={label}>{label}</span>)}</span>
      </div>
    </div>
  </footer>;
}
