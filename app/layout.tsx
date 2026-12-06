import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  Playfair_Display,
  JetBrains_Mono,
  DM_Sans,
} from 'next/font/google';
import './globals.css';
import SmoothScroll from './smooth-scroll';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VSD — Vector Space Dynamics | AI, Engineering & Space',
  description:
    'Practical AI, engineering, and space technology solutions for complex problems — built by Vector Space Dynamics.',
  openGraph: {
    title: 'VSD — Vector Space Dynamics | AI, Engineering & Space',
    description:
      'Practical AI, engineering, and space technology solutions for complex problems — built by Vector Space Dynamics.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VSD — Vector Space Dynamics',
    description:
      'Practical AI, engineering, and space technology solutions for complex problems.',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('vsd-theme');var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${playfairDisplay.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[var(--bg-page)] text-[var(--text-primary)] font-sans antialiased"
      >
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
