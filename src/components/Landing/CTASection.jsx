import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
// Import client logos
import jiffyLubeLogo from '../../assets/clients/Jiffy Lube_idy9hp5TIL_0.svg';
import firestoneLogo from '../../assets/clients/Firestone.png';
import midasLogo from '../../assets/clients/Midas_idKPVrJ-JJ_0.svg';
import advancedAutoLogo from '../../assets/clients/Advance Auto Parts_Logo_0.svg';
import michelinLogo from '../../assets/clients/Michelin_Logo_0.svg';
import pepBoysLogo from '../../assets/clients/Pep Boys.png';
import valvolineLogo from '../../assets/clients/Valvoline Instant Oil Change_idb718SxNL_0.svg';

/**
 * CTASection component
 * Modern CTA section with floating logos and playful doodles
 * Clean white background with scattered client logos
 */
const CTASection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section
      id="cta"
      className="py-16 sm:py-20 lg:py-32 bg-white relative overflow-hidden -mb-20 sm:-mb-24 lg:-mb-32"
      aria-labelledby="cta-heading"
      style={{ zIndex: 1 }}
    >
      {/* Floating Logos and Doodles - Hidden on mobile */}
      {!isMobile && (
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Left - Logo */}
        <div className="absolute top-10 left-10 w-16 h-16 bg-black rounded-xl shadow-lg transform rotate-6 opacity-80">
          <img
            src={firestoneLogo}
            alt="Firestone"
            className="w-full h-full p-2 object-contain"
          />
        </div>

        {/* Upper Mid-Left - Logo */}
        <div className="absolute top-20 left-32 w-16 h-16 bg-white border-2 border-gray-200 rounded-xl shadow-lg transform -rotate-6 opacity-90">
          <img
            src={michelinLogo}
            alt="Michelin"
            className="w-full h-full p-2 object-contain"
          />
        </div>

        {/* Upper Right - Logo */}
        <div className="absolute top-16 right-32 w-16 h-16 bg-black rounded-xl shadow-lg transform rotate-12 opacity-80">
          <img
            src={midasLogo}
            alt="Midas"
            className="w-full h-full p-2 object-contain"
          />
        </div>

        {/* Mid-Right - Logo */}
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-white border-2 border-gray-200 rounded-xl shadow-lg transform -rotate-12 opacity-90">
          <img
            src={advancedAutoLogo}
            alt="Advance Auto"
            className="w-full h-full p-2 object-contain"
          />
        </div>

        {/* Mid-Left - Logo */}
        <div className="absolute top-1/2 left-20 w-16 h-16 bg-primary-600 border-2 border-gray-200 rounded-xl shadow-lg transform rotate-6 opacity-90">
          <img
            src={jiffyLubeLogo}
            alt="Jiffy Lube"
            className="w-full h-full p-2 object-contain"
          />
        </div>

        {/* Bottom Left - Logo */}
        <div className="absolute bottom-20 left-16 w-16 h-16 bg-amber-50 border-2 border-gray-200 rounded-xl shadow-lg transform -rotate-6 opacity-90">
          <img
            src={pepBoysLogo}
            alt="Pep Boys"
            className="w-full h-full p-2 object-contain"
          />
        </div>

        {/* Bottom Right - Logo */}
        <div className="absolute bottom-24 right-24 w-16 h-16 bg-orange-500 border-2 border-gray-200 rounded-xl shadow-lg transform rotate-12 opacity-90">
          <img
            src={valvolineLogo}
            alt="Valvoline"
            className="w-full h-full p-2 object-contain"
          />
        </div>

        {/* Playful Doodles */}
        {/* Top Mid-Left - Character with microphone */}
        <div className="absolute top-32 left-1/4 w-20 h-20 opacity-60">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="35"
              fill="none"
              stroke="#1f2937"
              strokeWidth="3"
            />
            <circle cx="50" cy="45" r="8" fill="#1f2937" />
            <path
              d="M 35 55 Q 50 60 65 55"
              stroke="#1f2937"
              strokeWidth="3"
              fill="none"
            />
            <rect x="45" y="70" width="10" height="15" fill="#1f2937" />
            <line
              x1="50"
              y1="85"
              x2="50"
              y2="95"
              stroke="#1f2937"
              strokeWidth="3"
            />
            <line
              x1="40"
              y1="90"
              x2="60"
              y2="90"
              stroke="#1f2937"
              strokeWidth="3"
            />
            <circle cx="30" cy="40" r="3" fill="#1f2937" />
          </svg>
        </div>

        {/* Mid-Right - Character with camera */}
        <div className="absolute top-1/2 right-1/4 w-20 h-20 opacity-60 transform -rotate-6">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="35"
              fill="none"
              stroke="#1f2937"
              strokeWidth="3"
            />
            <circle cx="50" cy="45" r="8" fill="#1f2937" />
            <path
              d="M 35 55 Q 50 60 65 55"
              stroke="#1f2937"
              strokeWidth="3"
              fill="none"
            />
            <rect x="60" y="40" width="20" height="15" rx="2" fill="#1f2937" />
            <circle cx="70" cy="47" r="4" fill="white" />
            <line
              x1="50"
              y1="70"
              x2="50"
              y2="80"
              stroke="#1f2937"
              strokeWidth="3"
            />
          </svg>
        </div>
      </div>
      )}

      {/* Central Content */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Main Headline */}
        <h2
          id="cta-heading"
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 animate-fade-in"
          style={{ fontFamily: 'serif' }}
        >
          Ready to Simplify Your Vehicle Maintenance?
        </h2>

        {/* Sub-headline */}
        <p
          className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto animate-fade-in"
          style={{ animationDelay: '0.1s' }}
        >
          Join thousands of vehicle owners who trust ReviveRide to keep their
          vehicles running smoothly.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
          style={{ animationDelay: '0.2s' }}
        >
          <Link to="/signup" aria-label="Get access to ReviveRide">
            <button className="px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors flex items-center gap-2 shadow-lg">
              Get Started For Free <ArrowRight size={18} />
            </button>
          </Link>
          <Link to="/contact" aria-label="Talk to us">
            <button className="px-6 py-3 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 transition-colors shadow-lg">
              Schedule a Demo
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
