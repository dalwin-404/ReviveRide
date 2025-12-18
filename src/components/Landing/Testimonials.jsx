import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

import sarahImage from '../../assets/testimonials/sarah-johnson.jpg';
import michaelImage from '../../assets/testimonials/michael-chen.jpg';
import emilyImage from '../../assets/testimonials/emily-rodriguez.jpg';

/**
 * Testimonials section
 * Displays customer reviews as overlapping fanned-out cards
 * Enhanced with hover animations and different card themes
 */
const Testimonials = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [centerIndex, setCenterIndex] = useState(1); // Center card index (middle of 3 cards)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const allTestimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Business Owner',
      image: sarahImage,
      rating: 5,
      text: 'ReviveRide has completely transformed how I manage my fleet. The scheduling system is intuitive, and I never miss a service appointment anymore.',
      theme: 'white', // White background
    },
    {
      name: 'Michael Chen',
      role: 'Car Enthusiast',
      image: michaelImage,
      rating: 5,
      text: 'As someone with multiple vehicles, keeping track of maintenance was a nightmare. ReviveRide makes it effortless. Highly recommend!',
      theme: 'purple', // Purple gradient
    },
    {
      name: 'Emily Rodriguez',
      role: 'Daily Commuter',
      image: emilyImage,
      rating: 5,
      text: 'The AI assistant is incredible! It reminds me about services and answers all my questions instantly. This app is a game-changer.',
      theme: 'dark', // Dark/black background
    },
    {
      name: 'David Thompson',
      role: 'Fleet Manager',
      image: sarahImage, // Placeholder - you can add a 4th image
      rating: 5,
      text: 'Managing 50+ vehicles used to be overwhelming. ReviveRide streamlined everything. The analytics and reporting features are outstanding.',
      theme: 'white', // White background
    },
    {
      name: 'Priya Nair',
      role: 'Operations Lead',
      image: michaelImage,
      rating: 5,
      text: 'Dispatch and tracking are now effortless. Our team stays in sync and customers get updates instantly. The reliability is stellar.',
      theme: 'purple',
    },
  ];

  // Filter testimonials for mobile: only show Michael Chen, Emily Rodriguez, and David Thompson
  const testimonials = isMobile
    ? allTestimonials.filter(
        (testimonial) =>
          testimonial.name === 'Michael Chen' ||
          testimonial.name === 'Emily Rodriguez' ||
          testimonial.name === 'David Thompson'
      )
    : allTestimonials;

  // Abstract blurred background patterns suggesting cars and city streets
  const blurredStreetPattern = `data:image/svg+xml,%3Csvg width='1200' height='800' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cfilter id='blur'%3E%3CfeGaussianBlur stdDeviation='15'/%3E%3C/filter%3E%3ClinearGradient id='warmGrad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23e5e7eb;stop-opacity:0.4'/%3E%3Cstop offset='50%25' style='stop-color:%23d1d5db;stop-opacity:0.3'/%3E%3Cstop offset='100%25' style='stop-color:%23e5e7eb;stop-opacity:0.4'/%3E%3C/linearGradient%3E%3ClinearGradient id='warmGrad2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23bfdbfe;stop-opacity:0.25'/%3E%3Cstop offset='100%25' style='stop-color:%23e0e7ff;stop-opacity:0.2'/%3E%3C/linearGradient%3E%3ClinearGradient id='warmGrad3' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f3f4f6;stop-opacity:0.3'/%3E%3Cstop offset='100%25' style='stop-color:%23e5e7eb;stop-opacity:0.25'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg filter='url(%23blur)' opacity='0.5'%3E%3Crect x='100' y='300' width='180' height='100' rx='20' fill='url(%23warmGrad1)'/%3E%3Crect x='350' y='280' width='200' height='110' rx='20' fill='url(%23warmGrad2)'/%3E%3Crect x='600' y='290' width='190' height='105' rx='20' fill='url(%23warmGrad1)'/%3E%3Crect x='850' y='310' width='170' height='95' rx='20' fill='url(%23warmGrad3)'/%3E%3Crect x='100' y='500' width='200' height='100' rx='20' fill='url(%23warmGrad2)'/%3E%3Crect x='400' y='480' width='180' height='110' rx='20' fill='url(%23warmGrad1)'/%3E%3Crect x='700' y='490' width='190' height='105' rx='20' fill='url(%23warmGrad3)'/%3E%3C/g%3E%3Cg filter='url(%23blur)' opacity='0.3'%3E%3Cellipse cx='200' cy='200' rx='80' ry='50' fill='%23bfdbfe'/%3E%3Cellipse cx='500' cy='180' rx='70' ry='45' fill='%23e0e7ff'/%3E%3Cellipse cx='800' cy='220' rx='75' ry='48' fill='%23d1d5db'/%3E%3Cellipse cx='300' cy='600' rx='85' ry='52' fill='%23e0e7ff'/%3E%3Cellipse cx='650' cy='620' rx='72' ry='46' fill='%23bfdbfe'/%3E%3Cellipse cx='950' cy='580' rx='78' ry='50' fill='%23d1d5db'/%3E%3C/g%3E%3Cg filter='url(%23blur)' opacity='0.2'%3E%3Cpath d='M 150 400 L 200 380 L 250 400 L 250 450 L 150 450 Z' fill='%2393c5fd'/%3E%3Cpath d='M 400 380 L 450 360 L 500 380 L 500 430 L 400 430 Z' fill='%23bfdbfe'/%3E%3Cpath d='M 700 390 L 750 370 L 800 390 L 800 440 L 700 440 Z' fill='%2393c5fd'/%3E%3Cpath d='M 250 600 L 300 580 L 350 600 L 350 650 L 250 650 Z' fill='%23bfdbfe'/%3E%3Cpath d='M 600 580 L 650 560 L 700 580 L 700 630 L 600 630 Z' fill='%2393c5fd'/%3E%3C/g%3E%3Cg opacity='0.15'%3E%3Ccircle cx='150' cy='150' r='40' fill='%23bfdbfe' filter='url(%23blur)'/%3E%3Ccircle cx='450' cy='130' r='35' fill='%23e0e7ff' filter='url(%23blur)'/%3E%3Ccircle cx='750' cy='140' r='38' fill='%23d1d5db' filter='url(%23blur)'/%3E%3Ccircle cx='200' cy='700' r='42' fill='%23e0e7ff' filter='url(%23blur)'/%3E%3Ccircle cx='600' cy='720' r='36' fill='%23bfdbfe' filter='url(%23blur)'/%3E%3Ccircle cx='900' cy='680' r='39' fill='%23d1d5db' filter='url(%23blur)'/%3E%3C/g%3E%3C/svg%3E`;

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-16 lg:py-24 relative overflow-hidden"
      aria-labelledby="testimonials-heading"
      style={{
        background: '#ffffff', // Clean white background like the image
      }}
    >
      {/* Blurred Street/Car Pattern Layer */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${blurredStreetPattern}")`,
          backgroundSize: '1200px 800px',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
        aria-hidden="true"
      />

      {/* Warm Gradient Overlay Layers */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 20% 30%, rgba(191, 219, 254, 0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(224, 231, 255, 0.12) 0%, transparent 60%), radial-gradient(ellipse at 50% 50%, rgba(209, 213, 219, 0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Bokeh Effect Layer */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 15% 25%, rgba(191, 219, 254, 0.08) 0%, transparent 50%), radial-gradient(circle at 85% 75%, rgba(224, 231, 255, 0.06) 0%, transparent 50%), radial-gradient(circle at 50% 10%, rgba(209, 213, 219, 0.05) 0%, transparent 50%), radial-gradient(circle at 30% 90%, rgba(191, 219, 254, 0.07) 0%, transparent 50%), radial-gradient(circle at 70% 40%, rgba(224, 231, 255, 0.05) 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      {/* Soft Overlay for Text Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(249, 250, 251, 0.6) 0%, rgba(249, 250, 251, 0.7) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
          >
            Loved by Thousands of
            <span className="text-primary-600 block sm:inline">
              {' '}
              Vehicle Owners
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            See what our customers have to say about their experience with
            ReviveRide.
          </p>
        </div>

        {/* Layered, non-scrolling fanned-out cards */}
        <div
          className="relative w-full max-w-6xl mx-auto py-10"
          style={{ height: isMobile ? '400px' : '520px' }}
        >
          {testimonials.map((testimonial, index) => {
            // Layout for 3 cards on mobile, 5 cards on desktop
            let layouts, layout;
            
            if (isMobile) {
              // Mobile: Use centerIndex to determine which card is in center
              const relativePos = index - centerIndex;
              layouts = [
                {
                  translateX: -100,
                  rotate: -5,
                  zIndex: 20,
                  opacity: 0.85,
                  scale: 0.85,
                },
                { translateX: 0, rotate: 0, zIndex: 60, opacity: 1, scale: 1 },
                {
                  translateX: 100,
                  rotate: 5,
                  zIndex: 20,
                  opacity: 0.85,
                  scale: 0.85,
                },
              ];
              
              // Map relative position to layout
              if (relativePos === -1) {
                layout = layouts[0]; // Left card
              } else if (relativePos === 0) {
                layout = layouts[1]; // Center card
              } else if (relativePos === 1) {
                layout = layouts[2]; // Right card
              } else {
                // Cards outside visible range
                layout = {
                  translateX: relativePos < 0 ? -150 : 150,
                  rotate: relativePos < 0 ? -10 : 10,
                  zIndex: 10,
                  opacity: 0.3,
                  scale: 0.7,
                };
              }
            } else {
              // Desktop: Original 5-card layout
              layouts = [
                {
                  translateX: -260,
                  rotate: -12,
                  zIndex: 10,
                  opacity: 0.75,
                  scale: 0.92,
                },
                {
                  translateX: -140,
                  rotate: -7,
                  zIndex: 20,
                  opacity: 0.85,
                  scale: 0.96,
                },
                { translateX: 0, rotate: 0, zIndex: 60, opacity: 1, scale: 1 },
                {
                  translateX: 140,
                  rotate: 7,
                  zIndex: 20,
                  opacity: 0.85,
                  scale: 0.96,
                },
                {
                  translateX: 260,
                  rotate: 12,
                  zIndex: 10,
                  opacity: 0.75,
                  scale: 0.92,
                },
              ];
              layout = layouts[index % layouts.length];
            }

            const isHovered = hoveredIndex === index;
            const hoverScale = 1.1;
            const hoverLift = -14;
            const hoverZ = 200;

            // Determine card styling based on theme
            const getCardStyles = () => {
              switch (testimonial.theme) {
                case 'purple':
                  return {
                    background:
                      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    textColor: 'text-white',
                    quoteColor: 'text-purple-200',
                    borderColor: 'rgba(196, 181, 253, 0.35)',
                  };
                case 'dark':
                  return {
                    background:
                      'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
                    textColor: 'text-white',
                    quoteColor: 'text-gray-400',
                    borderColor: 'rgba(75, 85, 99, 0.35)',
                  };
                default: // white
                  return {
                    background: '#ffffff',
                    textColor: 'text-gray-900',
                    quoteColor: 'text-primary-100',
                    borderColor: 'rgba(229, 231, 235, 0.9)',
                  };
              }
            };

            const styles = getCardStyles();

            const handleCardClick = () => {
              if (isMobile) {
                // On mobile, clicking a card moves it to center
                setCenterIndex(index);
              }
            };

            return (
              <article
                key={index}
                className={`absolute ${isMobile ? 'w-64' : 'w-72 sm:w-80'} rounded-xl ${isMobile ? 'p-4' : 'p-5 sm:p-6'} shadow-xl border cursor-pointer`}
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) translateX(${
                    layout.translateX
                  }px) rotate(${layout.rotate}deg) scale(${
                    isHovered ? hoverScale : layout.scale
                  }) translateY(${isHovered ? hoverLift : 0}px)`,
                  background: styles.background,
                  borderColor: styles.borderColor,
                  zIndex: isHovered ? hoverZ : layout.zIndex,
                  opacity: isHovered ? 1 : layout.opacity,
                  boxShadow: isHovered
                    ? '0 25px 50px -12px rgba(0,0,0,0.3)'
                    : '0 18px 35px -12px rgba(0,0,0,0.25)',
                  transition:
                    'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease, box-shadow 300ms ease, z-index 0ms',
                }}
                onMouseEnter={() => !isMobile && setHoveredIndex(index)}
                onMouseLeave={() => !isMobile && setHoveredIndex(null)}
                onClick={handleCardClick}
                aria-label={`Testimonial from ${testimonial.name}`}
              >
                {/* Quote Icon */}
                <div
                  className={`absolute top-6 right-6 ${styles.quoteColor}`}
                  aria-hidden="true"
                >
                  <Quote size={28} />
                </div>

                {/* Rating */}
                <div
                  className="flex gap-1 mb-4"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={`${
                        testimonial.theme === 'white'
                          ? 'text-blue-500 fill-blue-500'
                          : testimonial.theme === 'purple'
                          ? 'text-white fill-white'
                          : 'text-blue-300 fill-blue-300'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote
                  className={`text-sm ${styles.textColor} mb-6 leading-relaxed relative z-10`}
                >
                  "{testimonial.text}"
                </blockquote>

                {/* Author Profile */}
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-opacity-20">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-opacity-30 ring-white">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className={`font-semibold ${styles.textColor} text-sm`}>
                      {testimonial.name}
                    </p>
                    <p
                      className={`text-xs ${
                        testimonial.theme === 'white'
                          ? 'text-gray-600'
                          : 'text-gray-300'
                      }`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
