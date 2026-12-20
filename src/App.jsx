import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import StorySection from './components/StorySection';
import ExperienceSection from './components/ExperienceSection';
import ReservationSection from './components/ReservationSection';
import VisitSection from './components/VisitSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <StorySection />
        <ExperienceSection />
        <ReservationSection />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}