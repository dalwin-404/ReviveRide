import React, { useState, useEffect, useRef } from 'react';
import {
  Wrench,
  Calendar,
  Car,
  FileText,
  Bell,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import ServiceCard from './ServiceCard';
import StackedCardWrapper from './StackedCardWrapper';

/**
 * Services component
 * Displays key features/services as cards with icons
 * Enhanced with animations and mobile optimizations
 * Auto-cycles through cards when section is in view
 */
const Services = () => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileCardIndex, setMobileCardIndex] = useState(0);
  const sectionRef = useRef(null);
  const autoPlayIntervalRef = useRef(null);
  const mobileScrollRef = useRef(null);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const services = [
    {
      icon: Calendar,
      title: 'Easy Scheduling',
      description:
        'Book service appointments in minutes with our intuitive scheduling system.',
      features: [
        'Real-time availability',
        'Automated reminders',
        'Flexible rescheduling',
      ],
    },
    {
      icon: Wrench,
      title: 'Service Management',
      description:
        'Track all your vehicle services in one place with detailed history and records.',
      features: [
        'Complete service history',
        'Maintenance tracking',
        'Service recommendations',
      ],
    },
    {
      icon: Car,
      title: 'Vehicle Profiles',
      description:
        'Maintain comprehensive profiles for all your vehicles with important details.',
      features: ['VIN tracking', 'Mileage monitoring', 'Service due dates'],
    },
    {
      icon: FileText,
      title: 'Digital Records',
      description:
        'Keep all service receipts and documents organized in digital format.',
      features: ['Cloud storage', 'Easy access', 'Export capabilities'],
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description:
        'Never miss a service appointment with automated reminders and alerts.',
      features: [
        'Email notifications',
        'SMS alerts',
        'Customizable preferences',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Reports',
      description:
        'Get insights into your vehicle maintenance costs and service patterns.',
      features: ['Cost tracking', 'Service trends', 'Maintenance reports'],
    },
  ];

  // Auto-play functionality: cycle through cards when section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of section is visible
        rootMargin: '0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Auto-cycle through cards when section is in view
  useEffect(() => {
    // Clear any existing interval
    if (autoPlayIntervalRef.current) {
      clearInterval(autoPlayIntervalRef.current);
      autoPlayIntervalRef.current = null;
    }

    // Start auto-play if section is in view and not paused (desktop only)
    if (isInView && !isPaused && !isMobile) {
      autoPlayIntervalRef.current = setInterval(() => {
        setActiveCardIndex((prevIndex) => (prevIndex + 1) % services.length);
      }, 3000); // Change card every 3 seconds
    }

    // Cleanup on unmount or when section leaves view
    return () => {
      if (autoPlayIntervalRef.current) {
        clearInterval(autoPlayIntervalRef.current);
        autoPlayIntervalRef.current = null;
      }
    };
  }, [isInView, isPaused, services.length, isMobile]);

  // Handle manual card change (pause auto-play temporarily)
  const handleCardChange = (newIndex) => {
    setActiveCardIndex(newIndex);
    setIsPaused(true);

    // Resume auto-play after 5 seconds of no interaction
    setTimeout(() => {
      setIsPaused(false);
    }, 5000);
  };

  // Handle mobile navigation
  const handleMobileNext = () => {
    const nextIndex = (mobileCardIndex + 1) % services.length;
    setMobileCardIndex(nextIndex);
  };

  const handleMobilePrev = () => {
    const prevIndex = (mobileCardIndex - 1 + services.length) % services.length;
    setMobileCardIndex(prevIndex);
  };

  // Sync scroll position when mobileCardIndex changes
  useEffect(() => {
    if (isMobile && mobileScrollRef.current) {
      const cardWidth = 280 + 16; // card width + gap (1rem = 16px)
      const scrollPosition = mobileCardIndex * cardWidth;
      mobileScrollRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
      });
    }
  }, [mobileCardIndex, isMobile]);

  // Abstract background patterns
  const dashboardPattern = `data:image/svg+xml,%3Csvg width='600' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231e40af;stop-opacity:0.15'/%3E%3Cstop offset='100%25' style='stop-color:%23064795;stop-opacity:0.08'/%3E%3C/linearGradient%3E%3ClinearGradient id='grad2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2310b981;stop-opacity:0.12'/%3E%3Cstop offset='100%25' style='stop-color:%23064795;stop-opacity:0.05'/%3E%3C/linearGradient%3E%3ClinearGradient id='grad3' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f97316;stop-opacity:0.1'/%3E%3Cstop offset='100%25' style='stop-color:%231e40af;stop-opacity:0.05'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg opacity='0.4'%3E%3Crect x='50' y='50' width='200' height='120' rx='12' fill='url(%23grad1)'/%3E%3Crect x='300' y='80' width='180' height='100' rx='12' fill='url(%23grad2)'/%3E%3Crect x='520' y='60' width='160' height='110' rx='12' fill='url(%23grad3)'/%3E%3Crect x='80' y='220' width='220' height='130' rx='12' fill='url(%23grad2)'/%3E%3Crect x='350' y='240' width='200' height='120' rx='12' fill='url(%23grad1)'/%3E%3C/g%3E%3Cg opacity='0.25'%3E%3Cpath d='M 100 100 L 120 100 L 120 120 L 100 120 Z' fill='%231e40af'/%3E%3Cpath d='M 150 100 L 200 100 L 200 110 L 150 110 Z' fill='%231e40af'/%3E%3Cpath d='M 320 120 L 400 120 L 400 130 L 320 130 Z' fill='%2310b981'/%3E%3Cpath d='M 320 140 L 360 140 L 360 150 L 320 150 Z' fill='%2310b981'/%3E%3Cpath d='M 540 90 L 600 90 L 600 100 L 540 100 Z' fill='%23f97316'/%3E%3Cpath d='M 540 110 L 580 110 L 580 120 L 540 120 Z' fill='%23f97316'/%3E%3C/g%3E%3Cg opacity='0.2'%3E%3Ccircle cx='120' cy='280' r='25' fill='none' stroke='%231e40af' stroke-width='2'/%3E%3Cpath d='M 120 255 L 120 305 M 95 280 L 145 280' stroke='%231e40af' stroke-width='2'/%3E%3Ccircle cx='450' cy='300' r='20' fill='none' stroke='%2310b981' stroke-width='2'/%3E%3Cpath d='M 450 280 L 450 320 M 430 300 L 470 300' stroke='%2310b981' stroke-width='2'/%3E%3C/g%3E%3C/svg%3E`;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-12 sm:py-16 lg:py-24 relative overflow-hidden"
      aria-labelledby="services-heading"
      style={{
        background:
          'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 25%, #cbd5e1 50%, #e2e8f0 75%, #f8fafc 100%)',
      }}
    >
      {/* Abstract Dashboard/Card Pattern Layer */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${dashboardPattern}")`,
          backgroundSize: '1200px 800px',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
        aria-hidden="true"
      />

      {/* Gradient Overlay Layers */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at top left, rgba(30, 64, 175, 0.08) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(16, 185, 129, 0.06) 0%, transparent 50%), radial-gradient(ellipse at top right, rgba(249, 115, 22, 0.05) 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      {/* Soft Blur Overlay for Calm Effect */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(248, 250, 252, 0.4) 0%, rgba(248, 250, 252, 0.6) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
          >
            Everything You Need to
            <span className="text-primary-600 block sm:inline">
              {' '}
              Manage Your Vehicle
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Comprehensive tools and features designed to make vehicle
            maintenance simple and stress-free.
          </p>
        </div>

        {/* Services Cards Container */}
        {isMobile ? (
          /* Mobile: Horizontal Scrollable Cards with Pagination Arrows */
          <div className="relative pb-4 -mx-4 px-4">
            {/* Left Arrow */}
            <button
              onClick={handleMobilePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors flex items-center justify-center w-10 h-10"
              aria-label="Previous service"
            >
              <ChevronLeft size={24} className="text-gray-700" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={handleMobileNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors flex items-center justify-center w-10 h-10"
              aria-label="Next service"
            >
              <ChevronRight size={24} className="text-gray-700" />
            </button>

            {/* Scrollable Cards Container */}
            <div
              ref={mobileScrollRef}
              className="overflow-x-auto pb-4 scrollbar-hide px-12"
              style={{
                scrollSnapType: 'x mandatory',
                scrollBehavior: 'smooth',
              }}
            >
              <div className="flex gap-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[280px]"
                    style={{ scrollSnapAlign: 'start' }}
                  >
                    <ServiceCard
                      {...service}
                      index={index}
                      isActive={mobileCardIndex === index}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Desktop: Stacked Cards */
          <div className="flex justify-center items-center min-h-[600px] py-12">
            <div
              className="relative w-full max-w-sm mx-auto"
              style={{
                perspective: '1200px',
                perspectiveOrigin: 'center center',
                height: '550px',
              }}
            >
              {services.map((service, index) => {
                // Calculate relative position for infinite loop
                const getRelativePosition = (cardIndex) => {
                  let relativePos = cardIndex - activeCardIndex;
                  if (relativePos > services.length / 2) {
                    relativePos -= services.length;
                  } else if (relativePos < -services.length / 2) {
                    relativePos += services.length;
                  }
                  return relativePos;
                };

                const relativePos = getRelativePosition(index);

                return (
                  <StackedCardWrapper
                    key={index}
                    index={index}
                    activeIndex={activeCardIndex}
                    totalCards={services.length}
                    onCardChange={handleCardChange}
                  >
                    <ServiceCard {...service} index={index} />
                  </StackedCardWrapper>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
