import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Navbar,
  Hero,
  Services,
  VideoTabs,
  HowItWorks,
  AIPreview,
  Testimonials,
  CTASection,
  Footer,
  TrustedServices,
} from '../components/Landing';

/**
 * Main Landing Page component
 * Combines all landing page sections in the specified order
 */
const LandingPage = () => {
  const location = useLocation();

  // Handle hash navigation when landing page loads
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1); // Remove the '#'
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300); // Delay to ensure page is rendered
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Trusted Services / Partners Section */}
      <TrustedServices />

      {/* Services Overview Section */}
      <Services />

      {/* Video Tabs Section */}
      <VideoTabs />

      {/* How It Works Section */}
      <HowItWorks />

      {/* AI-Powered Assistant Preview Section */}
      <AIPreview />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Call-to-Action Section */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;
