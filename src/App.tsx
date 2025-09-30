import HeroSection from './components/HeroSection';
import FloatingIcons from './components/FloatingIcons';
import WhyMaldives from './components/WhyMaldives';
import Experiences from './components/Experiences';
import Accommodations from './components/Accommodations';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import PlanYourTrip from './components/PlanYourTrip';

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Floating Icons Background */}
      <FloatingIcons />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Why Visit Maldives */}
      <WhyMaldives />
      
      {/* Experiences */}
      <Experiences />
      
      {/* Accommodations */}
      <Accommodations />
      
      {/* Gallery */}
      <Gallery />
      
      {/* Testimonials */}
      <Testimonials />
      
      {/* Plan Your Trip */}
      <PlanYourTrip />
    </div>
  );
}