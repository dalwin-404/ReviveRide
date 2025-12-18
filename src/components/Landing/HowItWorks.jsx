import React, { useState, useEffect } from 'react';
import signUpImage from '../../assets/img/Sign Up.png';
import addVehicleImage from '../../assets/img/Add Your Vehicle.png';
import scheduleImage from '../../assets/img/Schedule.png';

/**
 * How It Works section
 * Interactive 3-step process with hover/click to reveal images
 * Enhanced with animations and accessibility
 */
const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const steps = [
    {
      number: '01',
      title: 'Create Your Account',
      image: signUpImage,
      features: [
        'Quick sign-up process',
        'No credit card required',
        'Instant account activation',
      ],
    },
    {
      number: '02',
      title: 'Add Your Vehicle',
      image: addVehicleImage,
      features: [
        'VIN tracking',
        'Mileage monitoring',
        'Service history records',
      ],
    },
    {
      number: '03',
      title: 'Schedule & Manage',
      image: scheduleImage,
      features: [
        'Easy appointment booking',
        'Automated reminders',
        'Digital service records',
      ],
    },
  ];

  const handleStepEnter = (index) => {
    setActiveStep(index);
  };

  const handleStepLeave = () => {
    // Only clear on desktop, not on mobile
    if (!isMobile) {
      setActiveStep(null);
    }
  };

  const handleStepClick = (index) => {
    if (isMobile) {
      // On mobile: always set as active, don't toggle off
      setActiveStep(index);
    } else {
      // On desktop: toggle behavior (though hover handles it mostly)
      if (activeStep === index) {
        setActiveStep(null);
      } else {
        setActiveStep(index);
      }
    }
  };

  const activeStepData = activeStep !== null ? steps[activeStep] : null;

  return (
    <section
      id="how-it-works"
      className="py-12 sm:py-16 lg:py-24 bg-gray-50"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
          >
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Get started with ReviveRide in three simple steps. It's that easy!
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-8 lg:mb-12">
          {steps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => handleStepEnter(index)}
                onMouseLeave={handleStepLeave}
                onClick={() => handleStepClick(index)}
              >
                {/* Step Card */}
                <div
                  className={`relative rounded-2xl overflow-hidden transform transition-all duration-500 cursor-pointer h-full ${
                    isActive ? 'scale-105 shadow-xl' : 'hover:scale-105'
                  }`}
                >
                  {/* Default State - White Background with Text */}
                  <div
                    className={`bg-white p-6 sm:p-8 transition-all duration-500 flex flex-col ${
                      isActive && !isMobile
                        ? 'opacity-0 absolute inset-0 z-[1]'
                        : 'opacity-100 relative z-[2]'
                    }`}
                  >
                    {/* Step Number */}
                    <div className="flex items-start mb-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-900 text-white rounded-full flex items-center justify-center text-lg sm:text-xl font-bold">
                        {step.number}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 text-left uppercase">
                      {step.title}
                    </h3>

                    {/* Features List with Underlines */}
                    <div className="space-y-2 sm:space-y-3 mt-auto">
                      {step.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center">
                          <div className="w-full h-px bg-gray-300 mr-3"></div>
                          <span className="text-sm sm:text-base text-gray-700 font-medium whitespace-nowrap">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hover State - Image with Text Overlay */}
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      isActive
                        ? isMobile
                          ? 'opacity-70 z-[3]'
                          : 'opacity-100 z-[3]'
                        : 'opacity-0 z-[1] pointer-events-none'
                    }`}
                    onMouseEnter={() => handleStepEnter(index)}
                    onMouseLeave={handleStepLeave}
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div
                        className={`absolute inset-0 ${
                          isMobile
                            ? 'bg-gradient-to-b from-black/40 via-black/20 to-black/40'
                            : 'bg-gradient-to-b from-black/60 via-black/40 to-black/60'
                        }`}
                      ></div>
                    </div>

                    {/* Text Overlay */}
                    <div className="relative h-full flex flex-col justify-between p-6 sm:p-8 text-white">
                      {/* Top Section - Step Number and Title */}
                      <div>
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white text-gray-900 rounded-full flex items-center justify-center text-lg sm:text-xl font-bold mb-4">
                          {step.number}
                        </div>
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 uppercase">
                          {step.title}
                        </h3>
                      </div>

                      {/* Bottom Section - Features List */}
                      <div className="space-y-2 sm:space-y-3">
                        {step.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center">
                            <div className="w-full h-px bg-white/30 mr-3"></div>
                            <span className="text-sm sm:text-base font-medium whitespace-nowrap">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
