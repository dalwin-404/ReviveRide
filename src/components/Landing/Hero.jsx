import React from 'react';
import videoSrc from '../../assets/video/ReviveRide_Promotional_Video_Generation.mp4';
import Button from '../Button';

/**
 * Hero section component
 * Main landing area with video background and split layout
 * Enhanced with animations, transitions, and accessibility
 */
const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative h-screen min-h-[600px] flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          aria-label="ReviveRide promotional video background"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/30"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Left Column - Text Content */}
          <div className="text-left animate-fade-in mt-16 sm:mt-24 lg:mt-32">
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight">
              Keep Your Vehicle
              <span className="text-primary-400 block mt-2">
                Running Smoothly
              </span>
            </h1>

            {/* Body Text */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-200 mb-8 sm:mb-10 max-w-2xl leading-relaxed">
              Experience seamless car service management with ReviveRide.
              Schedule appointments, track maintenance, and keep your vehicle in
              perfect condition with our comprehensive platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection('services')}
                className="bg-black/50 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-black/70 hover:border-white/50 px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300"
                aria-label="Explore more services"
              >
                Explore More
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('cta')}
                className="bg-black/50 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-black/70 hover:border-white/50 px-8 py-4 rounded-lg font-semibold text-base transition-all duration-300"
                aria-label="Inquire about services"
              >
                Inquire
              </Button>
            </div>
          </div>

          {/* Right Column - Visual Space (video shows through) */}
          <div
            className="hidden lg:block relative h-full min-h-[400px] animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            {/* This space allows the video to show through on the right side */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Optional: Add any visual elements here if needed */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
