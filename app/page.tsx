import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PhilosophySection from '@/components/PhilosophySection';
import BentoDemo from '@/components/bento/bento-demo';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <HeroSection />
        <PhilosophySection />
        <BentoDemo />
      </main>
    </div>
  );
}
