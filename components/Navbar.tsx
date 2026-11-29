'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import SpecularButton from '@/components/SpecularButton';

const NAV_LINKS = [
  { label: 'Work', href: '#philosophy' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#philosophy' },
  { label: 'Research', href: '#philosophy' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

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
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 font-hero text-white ${scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-neutral-800 py-2.5 sm:py-3'
          : 'bg-black/60 backdrop-blur-md py-2.5 sm:py-[11px]'
          }`}
      >
        <div className="relative w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-8 flex items-center justify-between gap-6">
          {/* Left Zone: Original VSD Sparkle Mark + Single-Line Wordmark */}
          <a
            href="#top"
            aria-label="VSD — Vector Space Dynamics"
            className="inline-flex items-center gap-2.5 shrink-0 group py-1"
          >
            <Image
              src="/vsd-logo.webp?v=2"
              alt="Vector Space Dynamics"
              width={32}
              height={32}
              unoptimized
              className="size-7 sm:size-8 object-contain shrink-0"
            />
            <span className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.025em] leading-none whitespace-nowrap">
              VSD
            </span>
            <span aria-hidden="true" className="h-5 w-px bg-white/40 shrink-0" />
            <span className="flex flex-col text-[7px] sm:text-[7.5px] font-medium tracking-[0.22em] leading-[1.2] uppercase text-white/90 whitespace-nowrap">
              <span>VECTOR</span>
              <span>SPACE</span>
              <span>DYNAMICS</span>
            </span>
          </a>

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
                  className="py-1 text-sm leading-5 font-normal tracking-normal text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => setDrawerOpen(false)}
                  className="py-1 text-sm leading-5 font-normal tracking-normal text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Right Zone: Translucent Secondary Pill + Solid High-Contrast Primary Pill (Reference Sizing) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <SpecularButton
              size="sm"
              radius={999}
              tint="#ffffff"
              tintOpacity={0.04}
              textColor="#f5f5f5"
              lineColor="#ffffff"
              baseColor="#525252"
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
              className="hidden sm:inline-flex h-[42px] min-w-32 px-5 text-sm leading-5 font-normal tracking-normal whitespace-nowrap shrink-0"
            >
              Contact us
            </SpecularButton>

            <a
              href="#philosophy"
              className="inline-flex items-center justify-center h-10 sm:h-[42px] sm:min-w-[115px] px-3.5 rounded-full bg-white hover:bg-neutral-200 text-neutral-950 text-[13px] sm:text-sm leading-5 font-medium tracking-normal transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Explore Work
            </a>

            {/* Menu button for layouts without inline navigation */}
            <button
              type="button"
              onClick={() => {
                window.location.href = 'mailto:hello@vectorspacedynamics.com';
              }}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="vsd-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-150 shrink-0 cursor-pointer"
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
              className="relative z-10 w-full bg-black/75 backdrop-blur-2xl border-b border-white/10 text-white shadow-2xl"
            >
              <div className="max-w-[1024px] mx-auto px-6 sm:px-10 py-9 sm:py-12">
                <div className="flex justify-end sm:hidden mb-4">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-10">
                  <div className="sm:col-span-3">
                    <p className="text-xs font-medium text-neutral-400 mb-3.5">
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
                          className="text-2xl sm:text-[26px] font-medium tracking-[-0.02em] leading-snug text-white/90 hover:text-white transition-colors w-fit"
                        >
                          {item}
                        </a>
                      ))}
                    </nav>
                  </div>

                  <div className="sm:col-span-6">
                    <div className="mb-3.5 flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-neutral-400">Services</p>
                      <a
                        href={NAV_LINKS.find((link) => link.label === 'Services')?.href}
                        onClick={() => setDrawerOpen(false)}
                        className="text-xs font-medium text-white/80 hover:text-white"
                      >
                        View all services
                      </a>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                      <li>
                        <p className="text-sm font-medium text-white">AI Solutions</p>
                        <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                          AI chatbots, RAG systems, automation, computer vision, and intelligent workflows.
                        </p>
                      </li>
                      <li>
                        <p className="text-sm font-medium text-white">Custom Software</p>
                        <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                          Web apps, internal tools, APIs, dashboards, and business platforms.
                        </p>
                      </li>
                      <li>
                        <p className="text-sm font-medium text-white">SaaS Products</p>
                        <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                          Design and development of subscription-based digital products.
                        </p>
                      </li>
                      <li>
                        <p className="text-sm font-medium text-white">ERP &amp; CRM Systems</p>
                        <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                          Custom systems for operations, customer management, leads, sales, and internal workflows.
                        </p>
                      </li>
                      <li className="sm:col-span-2">
                        <p className="text-sm font-medium text-white">Web Design &amp; Development</p>
                        <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                          Strategy, UI/UX, responsive websites, animations, and deployment.
                        </p>
                      </li>
                    </ul>
                  </div>

                  <div className="sm:col-span-3">
                    <p className="text-xs font-medium text-neutral-400 mb-3.5">
                      Quick Links
                    </p>
                    <ul className="flex flex-col gap-2.5 text-sm font-medium text-white/80">
                      <li>
                        <a
                          href="#philosophy"
                          onClick={() => setDrawerOpen(false)}
                          className="hover:text-white transition-colors"
                        >
                          Explore Our Work
                        </a>
                      </li>
                      <li>
                        <a
                          href="mailto:hello@vectorspacedynamics.com"
                          onClick={() => setDrawerOpen(false)}
                          className="inline-flex items-center gap-1 hover:text-white transition-colors"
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
