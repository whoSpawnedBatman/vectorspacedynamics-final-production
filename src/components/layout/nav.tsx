'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { photographs, type PhotoKey } from '../../content/media';
import { brand, capabilityLinks } from '../../content/site';
import { Logo } from '../ui/logo';
import { TransitionLink } from '../animations/page-transition';
import './nav.css';

type MenuKey = 'capabilities' | 'work' | 'company';

const MENU_ORDER: MenuKey[] = ['capabilities', 'work', 'company'];

const MENU_CONFIG: Record<MenuKey, { width: number }> = {
  capabilities: { width: 640 },
  work: { width: 520 },
  company: { width: 224 },
};

const CAPABILITY_PHOTOS: Record<string, PhotoKey> = {
  '/services/ai-automation': 'home-cap-ai',
  '/services/custom-software-development': 'home-cap-software',
  '/services/saas-development': 'home-cap-saas',
  '/services/erp-crm': 'home-cap-erp',
  '/services/web-development': 'home-cap-web',
};

const WORK_CARDS: { title: string; description: string; href: string; photo: PhotoKey }[] = [
  {
    title: 'Selected work',
    description: 'Production systems built around real operations.',
    href: '/selected-work',
    photo: 'home-work-01',
  },
  {
    title: 'Research',
    description: 'Architecture notes, trials, and systems thinking.',
    href: '/research',
    photo: 'home-research',
  },
];

const COMPANY_LINKS = [
  { label: 'All services', href: '/services' },
  { label: 'Partners', href: '/partners' },
  { label: 'Careers', href: '/careers' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const spring = { type: 'spring', bounce: 0, duration: 0.46 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

export function SiteNav({ logo }: { logo: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [direction, setDirection] = useState(0);
  const [hoveredCap, setHoveredCap] = useState<string>(capabilityLinks[0][1]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [popoverHeight, setPopoverHeight] = useState<number>(320);

  const navRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const prevMenuRef = useRef<MenuKey | null>(null);
  const reduce = Boolean(useReducedMotion());

  useEffect(() => {
    const onScroll = () => {
      const pov = document.querySelector<HTMLElement>('[aria-labelledby="point-of-view"]');
      const isScrolled = pov
        ? pov.getBoundingClientRect().top <= 120
        : window.scrollY > 36;
      setScrolled(isScrolled);
      if (isScrolled) {
        setActiveMenu((prev) => (prev === 'company' || prev === 'work' ? null : prev));
      }
    };
    onScroll();

    const onOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    document.addEventListener('pointerdown', onOutsideClick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointerdown', onOutsideClick);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [pathname]);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el || !activeMenu) return;

    const measure = () => {
      const h = el.scrollHeight;
      if (h > 0) setPopoverHeight(h);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeMenu]);

  function openMenu(menu: MenuKey) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const prev = prevMenuRef.current;
    if (prev && prev !== menu) {
      const prevIdx = MENU_ORDER.indexOf(prev);
      const nextIdx = MENU_ORDER.indexOf(menu);
      setDirection(nextIdx > prevIdx ? 1 : -1);
    } else {
      setDirection(0);
    }
    prevMenuRef.current = menu;
    setActiveMenu(menu);
  }

  function scheduleClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
      prevMenuRef.current = null;
    }, 130);
  }

  function cancelClose() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function closeAll() {
    setActiveMenu(null);
    setMobileOpen(false);
    prevMenuRef.current = null;
  }

  const activePhotoKey = CAPABILITY_PHOTOS[hoveredCap] ?? 'home-cap-ai';
  const activePhoto = photographs[activePhotoKey];
  const workCards = WORK_CARDS.filter(card => pathname !== '/' || card.href !== '/selected-work');
  const singleCard = workCards.length === 1;
  const currentConfig = activeMenu === 'work' && singleCard
    ? { width: 272 }
    : MENU_CONFIG[activeMenu ?? 'capabilities'];

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <nav
        ref={navRef}
        className="nav-wrap"
        aria-label={brand.navbarLabel}
        onMouseLeave={scheduleClose}
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeAll();
        }}
      >
        <div className="nav-pill">
          <AnimatePresence initial={false}>
            {!scrolled && (
              <motion.div
                key="nav-logo"
                style={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}
                initial={reduce ? false : { opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, width: 0 }}
                transition={{ duration: reduce ? 0 : 0.26, ease }}
              >
                <Logo src={logo} />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="nav-right">
            <div className="nav-triggers">
              <button
                type="button"
                className="nav-trigger"
                data-active={activeMenu === 'capabilities'}
                aria-expanded={activeMenu === 'capabilities'}
                onMouseEnter={() => openMenu('capabilities')}
                onFocus={() => openMenu('capabilities')}
                onClick={() => (activeMenu === 'capabilities' ? closeAll() : openMenu('capabilities'))}
              >
                <span>Services</span>
                <svg className="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" />
                </svg>
              </button>

              <AnimatePresence initial={false}>
                {!scrolled && (
                  <motion.div
                    key="nav-work"
                    style={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}
                    initial={reduce ? false : { opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, width: 0 }}
                    transition={{ duration: reduce ? 0 : 0.26, ease }}
                  >
                    <button
                      type="button"
                      className="nav-trigger"
                      data-active={activeMenu === 'work'}
                      aria-expanded={activeMenu === 'work'}
                      onMouseEnter={() => openMenu('work')}
                      onFocus={() => openMenu('work')}
                      onClick={() => (activeMenu === 'work' ? closeAll() : openMenu('work'))}
                    >
                      <span>Work</span>
                      <svg className="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <TransitionLink
                className="nav-trigger"
                href="/research"
                onMouseEnter={closeAll}
                onClick={closeAll}
              >
                Research
              </TransitionLink>

              <AnimatePresence initial={false}>
                {!scrolled && (
                  <motion.div
                    key="nav-extra"
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' }}
                    initial={reduce ? false : { opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, width: 0 }}
                    transition={{ duration: reduce ? 0 : 0.26, ease }}
                  >
                    <button
                      type="button"
                      className="nav-trigger"
                      data-active={activeMenu === 'company'}
                      aria-expanded={activeMenu === 'company'}
                      onMouseEnter={() => openMenu('company')}
                      onFocus={() => openMenu('company')}
                      onClick={() => (activeMenu === 'company' ? closeAll() : openMenu('company'))}
                    >
                      <span>Company</span>
                      <svg className="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    </button>

                    <TransitionLink
                      className="nav-trigger"
                      href="/about"
                      onMouseEnter={closeAll}
                      onClick={closeAll}
                    >
                      About
                    </TransitionLink>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="nav-actions">
              <TransitionLink className="nav-cta-pill" href="/contact" onClick={closeAll}>
                Contact
              </TransitionLink>

              <button
                type="button"
                className="menu-toggle"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? brand.closeMenuLabel : brand.openMenuLabel}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <span />
                <span />
              </button>
            </div>

            {/* Shared Morphing Glass Popover (anchored under right nav cluster) */}
            <div className="nav-popover-anchor" onMouseEnter={cancelClose}>
              <AnimatePresence>
                {activeMenu && (
                  <motion.div
                    className="nav-popover"
                    initial={
                      reduce
                        ? { opacity: 0, width: currentConfig.width }
                        : {
                            opacity: 0,
                            scale: 0.96,
                            y: -8,
                            width: currentConfig.width,
                            height: popoverHeight,
                          }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      width: currentConfig.width,
                      height: popoverHeight,
                    }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6 }}
                    transition={reduce ? { duration: 0.15 } : { ...spring, opacity: { duration: 0.2, ease } }}
                  >
                <div ref={contentRef} className="nav-popover-content">
                  <AnimatePresence mode="popLayout" custom={direction}>
                    {activeMenu === 'capabilities' && (
                      <motion.div
                        key="capabilities"
                        className="nav-mega-explore"
                        custom={direction}
                        initial={reduce ? false : { opacity: 0, x: direction * 22 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -22 }}
                        transition={{ duration: reduce ? 0.12 : 0.24, ease }}
                      >
                        <div className="nav-mega-list">
                          {capabilityLinks.map(([title, href, description]) => {
                            const active = hoveredCap === href;
                            return (
                              <TransitionLink
                                key={href}
                                href={href}
                                className="nav-mega-item"
                                onMouseEnter={() => setHoveredCap(href)}
                                onFocus={() => setHoveredCap(href)}
                                onClick={closeAll}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="nav-cap-highlight"
                                    className="nav-mega-item-bg"
                                    transition={reduce ? { duration: 0 } : spring}
                                  />
                                )}
                                <strong>{title}</strong>
                                <small>{description}</small>
                              </TransitionLink>
                            );
                          })}
                        </div>

                        <div className="nav-mega-preview" aria-hidden="true">
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={activePhotoKey}
                              src={activePhoto.src}
                              alt=""
                              className="nav-mega-preview-img"
                              initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                              transition={{ duration: reduce ? 0 : 0.28, ease }}
                            />
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    )}

                    {activeMenu === 'work' && (
                      <motion.div
                        key="work"
                        className={singleCard ? 'nav-mega-cards nav-mega-cards--single' : 'nav-mega-cards'}
                        custom={direction}
                        initial={reduce ? false : { opacity: 0, x: direction * 22 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -22 }}
                        transition={{ duration: reduce ? 0.12 : 0.24, ease }}
                      >
                        {workCards.map((card) => {
                          const asset = photographs[card.photo];
                          return (
                            <TransitionLink
                              key={card.href}
                              href={card.href}
                              className="nav-visual-card"
                              onClick={closeAll}
                            >
                              <img src={asset.src} alt="" />
                              <strong>{card.title}</strong>
                              <small>{card.description}</small>
                            </TransitionLink>
                          );
                        })}
                      </motion.div>
                    )}

                    {activeMenu === 'company' && (
                      <motion.div
                        key="company"
                        className="nav-mega-simple"
                        custom={direction}
                        initial={reduce ? false : { opacity: 0, x: direction * 22 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -22 }}
                        transition={{ duration: reduce ? 0.12 : 0.24, ease }}
                      >
                        {COMPANY_LINKS.map((link) => (
                          <TransitionLink
                            key={link.href}
                            href={link.href}
                            className="nav-simple-link"
                            onClick={closeAll}
                          >
                            {link.label}
                          </TransitionLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="nav-mobile-drawer"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: reduce ? 0.12 : 0.24, ease }}
            >
              <div className="nav-mobile-group">
                <div className="nav-mobile-heading">Services</div>
                <div className="nav-mega-list">
                  {capabilityLinks.map(([title, href, description]) => (
                    <TransitionLink
                      key={href}
                      href={href}
                      className="nav-mega-item"
                      onClick={closeAll}
                    >
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </TransitionLink>
                  ))}
                </div>
              </div>
              <div className="nav-mobile-group">
                <div className="nav-mobile-heading">Work &amp; Company</div>
                <div className="nav-mega-simple nav-mobile-simple">
                  {pathname !== "/" && <TransitionLink href="/selected-work" className="nav-simple-link" onClick={closeAll}>Selected work</TransitionLink>}
                  <TransitionLink href="/research" className="nav-simple-link" onClick={closeAll}>Research</TransitionLink>
                  <TransitionLink href="/partners" className="nav-simple-link" onClick={closeAll}>Partners</TransitionLink>
                  <TransitionLink href="/careers" className="nav-simple-link" onClick={closeAll}>Careers</TransitionLink>
                  <TransitionLink href="/about" className="nav-simple-link" onClick={closeAll}>About</TransitionLink>
                  <TransitionLink href="/contact" className="nav-simple-link" onClick={closeAll}>Contact</TransitionLink>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
