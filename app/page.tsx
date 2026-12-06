import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PhilosophySection from '@/components/PhilosophySection';
import BentoDemo from '@/components/bento/bento-demo';

import SelectedWork from '@/components/SelectedWork';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar />
      <main>
        <HeroSection />
        <PhilosophySection />
        <BentoDemo />
        <SelectedWork />
      </main>
    </div>
  );
}

