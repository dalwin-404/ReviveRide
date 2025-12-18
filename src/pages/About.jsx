import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Heart,
  Users,
  Award,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Navbar from '../components/Landing/Navbar';
import Footer from '../components/Landing/Footer';
import Team from '../components/Landing/Team';
import Button from '../components/Button';
import CountUp from '../components/CountUp';
// Import auto images for hero collage
import auto1Image from '../assets/about-image/auto1.jpg';
import auto2Image from '../assets/about-image/auto2.jpg';
import auto3Image from '../assets/about-image/auto3.jpg';
import auto4Image from '../assets/about-image/auto4.jpg';
import auto5Image from '../assets/about-image/auto5.jpg';
// Mission/Vision card images
import missionImage from '../assets/about-image/missionImage.png';
import visionImage from '../assets/about-image/visionImage.png';
// Import client logos for CTA section
import jiffyLubeLogo from '../assets/clients/Jiffy Lube_idy9hp5TIL_0.svg';
import firestoneLogo from '../assets/clients/Firestone.png';
import midasLogo from '../assets/clients/Midas_idKPVrJ-JJ_0.svg';
import advancedAutoLogo from '../assets/clients/Advance Auto Parts_Logo_0.svg';
import michelinLogo from '../assets/clients/Michelin_Logo_0.svg';
import pepBoysLogo from '../assets/clients/Pep Boys.png';
import valvolineLogo from '../assets/clients/Valvoline Instant Oil Change_idb718SxNL_0.svg';

/**
 * 3D Cover Flow Roadmap Slider Component
 * Displays company milestones in a 3D carousel with glassmorphism design
 */
const StoryRoadmapSlider = ({ milestones }) => {
  const [activeIndex, setActiveIndex] = useState(
    Math.floor(milestones.length / 2)
  );
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleCardClick = (index) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      // Clear hover state on click to ensure smooth transition
      setHoveredIndex(null);
    }
  };

  const handleCardHover = (index) => {
    // Set hover state for any card - allows gliding even on side cards
    setHoveredIndex(index);
  };

  const handleCardLeave = () => {
    setHoveredIndex(null);
  };

  const handlePrev = () => {
    const prevIndex = (activeIndex - 1 + milestones.length) % milestones.length;
    setActiveIndex(prevIndex);
    setHoveredIndex(null);
  };

  const handleNext = () => {
    const nextIndex = (activeIndex + 1) % milestones.length;
    setActiveIndex(nextIndex);
    setHoveredIndex(null);
  };

  const getCardStyle = (index) => {
    // Use hovered index if available, otherwise use active index
    const referenceIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
    const offset = index - referenceIndex;
    const absOffset = Math.abs(offset);
    const isActive = offset === 0;
    const isLeft = offset < 0;
    const isRight = offset > 0;
    const isHovered = hoveredIndex === index;

    // Calculate transform values with rotateY for stacked effect
    let translateX = 0;
    let translateZ = 0;
    let rotateY = 0;
    let scale = 1;
    let opacity = 1;
    let zIndex = milestones.length - absOffset;

    if (isActive) {
      // Center card - front and center, no rotation
      scale = 1.2;
      translateX = 0;
      translateZ = 0;
      rotateY = 0;
      opacity = 1;
      // Hovered cards get highest z-index, then active cards
      zIndex = isHovered ? milestones.length + 10 : milestones.length + 1;
    } else if (isLeft) {
      // Left side cards - rotate right and stack behind
      translateX = -280 * absOffset;
      translateZ = -200 * absOffset;
      rotateY = 25 * absOffset; // Rotate right (positive Y rotation)
      scale = 1 - absOffset * 0.15;
      opacity = Math.max(0.3, 1 - absOffset * 0.25);
      // Ensure hovered cards are always on top
      if (isHovered) {
        zIndex = milestones.length + 10;
      }
    } else if (isRight) {
      // Right side cards - rotate left and stack behind
      translateX = 280 * absOffset;
      translateZ = -200 * absOffset;
      rotateY = -25 * absOffset; // Rotate left (negative Y rotation)
      scale = 1 - absOffset * 0.15;
      opacity = Math.max(0.3, 1 - absOffset * 0.25);
      // Ensure hovered cards are always on top
      if (isHovered) {
        zIndex = milestones.length + 10;
      }
    }

    return {
      transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity: opacity,
      zIndex: zIndex,
    };
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 roadmap-slider-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
            Our Story
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto px-4">
            From a simple idea to a platform trusted by thousands
          </p>
        </div>

        {/* 3D Cover Flow Container */}
        <div className="roadmap-slider-container relative">
          {/* Left Arrow - Glass Style */}
          <button
            onClick={handlePrev}
            className="roadmap-arrow roadmap-arrow--left"
            aria-label="Previous milestone"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>

          {/* Right Arrow - Glass Style */}
          <button
            onClick={handleNext}
            className="roadmap-arrow roadmap-arrow--right"
            aria-label="Next milestone"
          >
            <ChevronRight size={24} className="text-white" />
          </button>

          <div className="roadmap-slider-track">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`roadmap-card ${
                  index === activeIndex ? 'roadmap-card--active' : ''
                } ${hoveredIndex === index ? 'roadmap-card--hovered' : ''}`}
                style={getCardStyle(index)}
                onClick={() => handleCardClick(index)}
                onMouseEnter={() => handleCardHover(index)}
                onMouseLeave={handleCardLeave}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(index);
                  }
                }}
                aria-label={`View milestone: ${milestone.year} - ${milestone.title}`}
              >
                <div className="roadmap-card__content">
                  <div className="roadmap-card__year">{milestone.year}</div>
                  <h3 className="roadmap-card__title">{milestone.title}</h3>
                  <p className="roadmap-card__description">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {milestones.map((_, index) => (
            <button
              key={index}
              className={`roadmap-dot ${
                index === activeIndex ? 'roadmap-dot--active' : ''
              }`}
              onClick={() => handleCardClick(index)}
              aria-label={`Go to milestone ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * About page component
 * Displays company information, mission, vision, values, and story
 */
const About = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  const values = [
    {
      icon: Shield,
      title: 'Reliability',
      description:
        'We provide dependable service management solutions you can trust for your vehicle maintenance needs.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description:
        'We leverage cutting-edge technology to simplify and enhance your vehicle service experience.',
    },
    {
      icon: Heart,
      title: 'Customer First',
      description:
        'Your satisfaction is our priority. We build features based on real customer feedback and needs.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description:
        'We strive for excellence in every aspect of our platform, from design to functionality.',
    },
  ];

  const valueImages = [auto1Image, auto2Image, auto3Image, auto4Image];

  const stats = [
    { number: '50K+', label: 'Active Users', icon: Users },
    { number: '200K+', label: 'Services Booked', icon: CheckCircle },
    { number: '4.9/5', label: 'User Rating', icon: Award },
    { number: '99.9%', label: 'Uptime', icon: TrendingUp },
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Founded',
      description:
        'ReviveRide was born from a simple idea: making vehicle maintenance effortless.',
    },
    {
      year: '2021',
      title: 'First 1,000 Users',
      description:
        'Reached our first milestone with enthusiastic early adopters.',
    },
    {
      year: '2022',
      title: 'AI Integration',
      description:
        'Launched our AI-powered assistant to revolutionize service management.',
    },
    {
      year: '2023',
      title: '50K Users',
      description:
        'Celebrated 50,000 active users and expanded our service network.',
    },
    {
      year: '2024',
      title: 'Platform Expansion',
      description: 'Continuing to innovate and serve vehicle owners worldwide.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative pt-24 lg:pt-32 pb-0 overflow-hidden"
        style={{ backgroundColor: '#0f172a' }}
      >
        {/* Wavy Bottom Border */}
        <div
          className="absolute bottom-0 left-0 right-0 w-full"
          style={{ height: '100px' }}
        >
          <svg
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            className="w-full h-full"
            style={{ display: 'block' }}
          >
            <path
              d="M0,50 Q150,20 300,50 T600,50 T900,50 T1200,50 L1200,100 L0,100 Z"
              fill="#f8fafc"
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[600px] lg:min-h-[700px]">
            {/* Left Column - Text Content */}
            <div className="text-white animate-fade-in -mt-70 lg:-mt-80">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                We're changing
                <span className="block">the way people</span>
                <span className="block">care for their vehicles</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl">
                Helping drivers connect with trusted service providers, manage
                maintenance, and stay in control—every mile of the journey.
              </p>
            </div>

            {/* Right Column - Masonry Image Gallery */}
            <div className="relative w-full min-h-[500px] lg:min-h-[600px]">
              <div className="hero-image-gallery">
                {/* Image 1 - Left column, top */}
                <div
                  className="hero-gallery-item"
                  style={{
                    gridColumn: '1',
                    gridRow: '1 / span 2',
                    marginTop: '0',
                    marginLeft: '0',
                  }}
                >
                  <img
                    src={auto1Image}
                    alt="Automotive service"
                    className="w-full h-full object-cover"
                    style={{ borderRadius: '20px', aspectRatio: '3/4' }}
                  />
                </div>

                {/* Image 2 - Middle column, offset down */}
                <div
                  className="hero-gallery-item"
                  style={{
                    gridColumn: '2',
                    gridRow: '2 / span 2',
                    marginTop: '40px',
                    marginLeft: '-20px',
                  }}
                >
                  <img
                    src={auto2Image}
                    alt="Automotive service"
                    className="w-full h-full object-cover"
                    style={{ borderRadius: '20px', aspectRatio: '3/4' }}
                  />
                </div>

                {/* Image 3 - Right column, top */}
                <div
                  className="hero-gallery-item"
                  style={{
                    gridColumn: '3',
                    gridRow: '1 / span 2',
                    marginTop: '20px',
                    marginLeft: '-15px',
                  }}
                >
                  <img
                    src={auto3Image}
                    alt="Automotive service"
                    className="w-full h-full object-cover"
                    style={{ borderRadius: '20px', aspectRatio: '3/4' }}
                  />
                </div>

                {/* Image 4 - Left column, bottom */}
                <div
                  className="hero-gallery-item"
                  style={{
                    gridColumn: '1',
                    gridRow: '3 / span 2',
                    marginTop: '-30px',
                    marginLeft: '20px',
                  }}
                >
                  <img
                    src={auto4Image}
                    alt="Automotive service"
                    className="w-full h-full object-cover"
                    style={{ borderRadius: '20px', aspectRatio: '3/4' }}
                  />
                </div>

                {/* Image 5 - Right column, bottom */}
                <div
                  className="hero-gallery-item"
                  style={{
                    gridColumn: '3',
                    gridRow: '3 / span 2',
                    marginTop: '-20px',
                    marginLeft: '-10px',
                  }}
                >
                  <img
                    src={auto5Image}
                    alt="Automotive service"
                    className="w-full h-full object-cover"
                    style={{ borderRadius: '20px', aspectRatio: '3/4' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                    <Icon
                      className="text-primary-600"
                      size={28}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                    <CountUp value={stat.number} />
                  </div>
                  <div className="text-sm sm:text-base text-gray-600">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-16 lg:pb-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission */}
            <article
              className="mv-card group relative overflow-hidden rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300 animate-fade-in"
              aria-label="Our Mission"
            >
              <div className="mv-card__media" aria-hidden="true">
                <img
                  src={missionImage}
                  alt=""
                  className="mv-card__img"
                  loading="lazy"
                />
              </div>
              <div className="mv-card__overlay" aria-hidden="true" />

              {/* Floating action */}
              <Link
                to="/about"
                className="mv-card__action"
                aria-label="Learn more about our mission"
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>

              <div className="mv-card__content">
                <div className="mv-card__tag" aria-hidden="true">
                  Trust • Care • Clarity
                </div>

                <div className="mv-card__header">
                  <div className="mv-card__iconWrap" aria-hidden="true">
                    <Target className="text-white" size={20} />
                  </div>
                  <h2 className="mv-card__title">Our Mission</h2>
                </div>

                <p className="mv-card__desc">
                  To revolutionize vehicle maintenance management by providing
                  an intuitive, AI-powered platform that helps vehicle owners
                  stay on top of their car's health and save time.
                </p>
              </div>
            </article>

            {/* Vision */}
            <article
              className="mv-card group relative overflow-hidden rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300 animate-fade-in"
              style={{ animationDelay: '0.1s' }}
              aria-label="Our Vision"
            >
              <div className="mv-card__media" aria-hidden="true">
                <img
                  src={visionImage}
                  alt=""
                  className="mv-card__img"
                  loading="lazy"
                />
              </div>
              <div className="mv-card__overlay" aria-hidden="true" />

              {/* Floating action */}
              <Link
                to="/about"
                className="mv-card__action"
                aria-label="Learn more about our vision"
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>

              <div className="mv-card__content">
                <div
                  className="mv-card__tag mv-card__tag--alt"
                  aria-hidden="true"
                >
                  Premium • Modern • Secure
                </div>

                <div className="mv-card__header">
                  <div className="mv-card__iconWrap" aria-hidden="true">
                    <Eye className="text-white" size={20} />
                  </div>
                  <h2 className="mv-card__title">Our Vision</h2>
                </div>

                <p className="mv-card__desc">
                  To become the world's most trusted vehicle service management
                  platform, empowering millions of vehicle owners to maintain
                  their vehicles effortlessly while building a connected
                  ecosystem of service providers and customers.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
              Our Core Values
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              The principles that guide everything we do at ReviveRide
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <article
                  key={index}
                  className="value-card group relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Parallax background layer */}
                  <div
                    className="value-card__bg"
                    style={{
                      backgroundImage: `url(${
                        valueImages[index % valueImages.length]
                      })`,
                    }}
                    aria-hidden="true"
                  />

                  {/* Gradient overlays */}
                  <div className="value-card__overlay" aria-hidden="true" />

                  {/* Content */}
                  <div className="value-card__content">
                    <div className="value-card__top">
                      <div className="value-card__iconWrap" aria-hidden="true">
                        <Icon className="text-white" size={22} />
                      </div>
                      <h3 className="value-card__title">{value.title}</h3>
                    </div>

                    <p className="value-card__desc">{value.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <Team />

      {/* Our Story Section - 3D Cover Flow Roadmap Slider */}
      <StoryRoadmapSlider milestones={milestones} />

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-32 bg-white relative overflow-hidden">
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
              <rect
                x="60"
                y="40"
                width="20"
                height="15"
                rx="2"
                fill="#1f2937"
              />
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

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
