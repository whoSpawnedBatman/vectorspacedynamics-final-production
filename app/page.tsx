import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PhilosophySection from '@/components/PhilosophySection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#05080F] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <PhilosophySection />
      </main>
    </div>
  );
}
