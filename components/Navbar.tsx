'use client';

import { useEffect, useState } from 'react';
import BrandLockup from './BrandLockup';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import SpecularButton from '@/components/SpecularButton';
import ThemeToggle, { useThemeMode } from '@/components/ThemeToggle';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services' },
  { label: 'About', href: '#philosophy' },
  { label: 'Research', href: '#philosophy' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useThemeMode();
  const overHero = !scrolled && !drawerOpen;
  const isLightChrome = theme === 'light' && !overHero;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        style={
          overHero
            ? undefined
            : {
                backgroundColor: 'var(--nav-bg-scrolled)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }
        }
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 font-sans ${
          overHero
            ? 'bg-transparent text-white py-2.5'
            : 'backdrop-blur-xl border-b py-2'
        }`}
      >
        <div className="relative w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-8 flex items-center justify-between gap-6">
          <BrandLockup forceLight={overHero} />

          {/* Center Zone: Dead-Centered Quiet Single-Line Navigation Links (Reference Spacing & Type) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 absolute left-1/2 -translate-x-1/2"
          >
            {NAV_LINKS.map((link) =>
              link.label === 'Services' ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => setDrawerOpen((prev) => !prev)}
                  onMouseEnter={() => setDrawerOpen(true)}
                  aria-expanded={drawerOpen}
                  aria-controls="vsd-navigation-drawer"
                  className={`py-1 text-xs leading-none font-normal tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isLightChrome ? 'text-black/70 hover:text-black' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => setDrawerOpen(false)}
                  className={`py-1 text-xs leading-none font-normal tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 ${
                    isLightChrome ? 'text-black/70 hover:text-black' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Right Zone: Theme Toggle + Specular Contact Pill */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle
              className={
                isLightChrome
                  ? 'text-neutral-700 hover:text-black hover:bg-black/5'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }
            />

            <SpecularButton
              size="sm"
              radius={999}
              tint={isLightChrome ? '#000000' : '#ffffff'}
              tintOpacity={isLightChrome ? 0.05 : 0.04}
              textColor={isLightChrome ? '#1d1d1f' : '#f5f5f5'}
              lineColor={isLightChrome ? '#1d1d1f' : '#ffffff'}
              baseColor={isLightChrome ? '#a1a1aa' : '#525252'}
              intensity={1}
              idleIntensity={0.35}
              shineSize={10}
              shineFade={34}
              thickness={1.2}
              glow={1}
              followMouse
              proximity={250}
              onClick={() => {
                window.location.href = 'mailto:hello@vectorspacedynamics.com';
              }}
              className="hidden sm:inline-flex !h-8 !px-4 !py-0 !text-xs leading-none font-normal tracking-normal whitespace-nowrap shrink-0"
            >
              Contact us
            </SpecularButton>

            {/* Menu button for layouts without inline navigation */}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="vsd-navigation-drawer"
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-150 shrink-0 cursor-pointer ${
                isLightChrome
                  ? 'bg-black/5 hover:bg-black/10 text-neutral-900'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <Menu className="w-[17px] h-[17px] stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Apple-Style Top-Down Glass Mega Menu */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="vsd-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation and contact menu"
            className="fixed inset-0 z-30 pt-[62px] sm:pt-[64px]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onMouseLeave={() => setDrawerOpen(false)}
              style={{
                backgroundColor: 'var(--menu-bg)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              className="relative z-10 w-full backdrop-blur-2xl border-b shadow-2xl"
            >
              <div className="max-w-[1024px] mx-auto px-6 sm:px-10 py-9 sm:py-12">
                <div className="flex justify-end sm:hidden mb-4">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-current/10 hover:bg-current/20 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-10">
                  <div className="sm:col-span-3">
                    <p className="text-xs font-medium text-[var(--text-muted)] mb-3.5">
                      Explore
                    </p>
                    <nav aria-label="Explore" className="flex flex-col gap-2.5">
                      {[
                        'How We Work',
                        'Our Approach',
                        'Research & Experiments',
                        'Start a Project',
                      ].map((item) => (
                        <a
                          key={item}
                          href={item === 'Start a Project' ? 'mailto:hello@vectorspacedynamics.com' : '#philosophy'}
                          onClick={() => setDrawerOpen(false)}
                          className="text-2xl sm:text-[26px] font-medium tracking-[-0.02em] leading-snug opacity-85 hover:opacity-100 transition-opacity w-fit"
                        >
                          {item}
                        </a>
                      ))}
                    </nav>
                  </div>

                  <div className="sm:col-span-6">
                    <p className="mb-3.5 text-xs font-medium text-[var(--text-muted)]">Services</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                      <li>
                        <p className="text-sm font-medium">AI Solutions</p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                          AI chatbots, RAG systems, automation, computer vision, and intelligent workflows.
                        </p>
                      </li>
                      <li>
                        <p className="text-sm font-medium">Custom Software</p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                          Web apps, internal tools, APIs, dashboards, and business platforms.
                        </p>
                      </li>
                      <li>
                        <p className="text-sm font-medium">SaaS Products</p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                          Design and development of subscription-based digital products.
                        </p>
                      </li>
                      <li>
                        <p className="text-sm font-medium">ERP &amp; CRM Systems</p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                          Custom systems for operations, customer management, leads, sales, and internal workflows.
                        </p>
                      </li>
                      <li className="sm:col-span-2">
                        <p className="text-sm font-medium">Web Design &amp; Development</p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                          Strategy, UI/UX, responsive websites, animations, and deployment.
                        </p>
                      </li>
                    </ul>
                  </div>

                  <div className="sm:col-span-3">
                    <p className="text-xs font-medium text-[var(--text-muted)] mb-3.5">
                      Quick Links
                    </p>
                    <ul className="flex flex-col gap-2.5 text-sm font-medium text-[var(--text-secondary)]">
                      <li>
                        <a
                          href="#work"
                          onClick={() => setDrawerOpen(false)}
                          className="hover:text-[var(--text-primary)] transition-colors"
                        >
                          Explore Our Work
                        </a>
                      </li>
                      <li>
                        <a
                          href="mailto:hello@vectorspacedynamics.com"
                          onClick={() => setDrawerOpen(false)}
                          className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
                        >
                          <span>hello@vectorspacedynamics.com</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
