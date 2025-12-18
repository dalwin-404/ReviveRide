import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Car, Menu, X } from 'lucide-react';
import Button from '../Button';

/**
 * Landing page navigation bar component
 * Features sticky behavior and mobile-responsive menu
 * Enhanced with animations and accessibility
 */
const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isLandingPage = location.pathname === '/';

  // Handle scroll direction for navbar visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show navbar when scrolling up, hide when scrolling down
      if (currentScrollY < lastScrollY) {
        // Scrolling up - show navbar
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px - hide navbar
        setIsVisible(false);
      }
      
      // Always show navbar at the top
      if (currentScrollY < 10) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  // Handle scroll to section - works on landing page or navigates to landing page
  const handleSectionClick = (sectionId) => {
    setIsMobileMenuOpen(false);
    
    if (isLandingPage) {
      // If on landing page, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If on another page, navigate to landing page with hash
      navigate(`/#${sectionId}`);
      // Scroll after navigation
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Handle hash navigation when landing page loads
  useEffect(() => {
    if (isLandingPage && location.hash) {
      const sectionId = location.hash.substring(1); // Remove the '#'
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [isLandingPage, location.hash]);

  const navLinks = [
    { label: 'Services', id: 'services', isRoute: false },
    { label: 'How It Works', id: 'how-it-works', isRoute: false },
    { label: 'Testimonials', id: 'testimonials', isRoute: false },
    { label: 'About', path: '/about', isRoute: true },
  ];

  const NavCarouselLabel = ({ label }) => {
    return (
      <span className="nav-carousel" aria-hidden="true">
        <span className="nav-carousel__inner">
          <span className="nav-carousel__item">{label}</span>
          <span className="nav-carousel__item">{label}</span>
        </span>
      </span>
    );
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 transition-transform duration-300 hover:scale-105 focus:outline-none rounded-lg p-1"
            aria-label="ReviveRide home"
          >
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-primary-700">
              <Car className="text-white" size={24} aria-hidden="true" />
            </div>
            <span className="text-xl lg:text-2xl font-bold text-gray-900">
              ReviveRide
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-900 hover:text-primary-700 font-medium transition-all duration-200 relative group focus:outline-none rounded px-2 py-1 leading-none"
                  aria-label={`Navigate to ${link.label} page`}
                >
                  <span className="sr-only">{link.label}</span>
                  <NavCarouselLabel label={link.label} />
                </Link>
              ) : (
                <button
                  key={link.id}
                  onClick={() => handleSectionClick(link.id)}
                  className="text-gray-900 hover:text-primary-700 font-medium transition-all duration-200 relative group focus:outline-none rounded px-2 py-1 leading-none"
                  aria-label={`Navigate to ${link.label} section`}
                >
                  <span className="sr-only">{link.label}</span>
                  <NavCarouselLabel label={link.label} />
                </button>
              )
            )}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <Link
              to="/login"
              className="text-gray-900 hover:text-primary-700 font-medium transition-all duration-200 relative group focus:outline-none rounded px-2 py-1 leading-none"
              aria-label="Login to your account"
            >
              <span className="sr-only">Login</span>
              <NavCarouselLabel label="Login" />
            </Link>
            <Link to="/signup" aria-label="Sign up for ReviveRide">
              <Button className="transform transition-all duration-300 hover:scale-105">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-900 hover:text-primary-700 transition-all duration-200 rounded-lg focus:outline-none"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen
              ? 'max-h-96 opacity-100 py-4 border-t border-gray-200 bg-white/90 backdrop-blur-md'
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-left text-gray-900 hover:text-primary-700 font-medium transition-all duration-200 py-2 px-2 rounded-lg hover:bg-gray-100 focus:outline-none"
                  aria-label={`Navigate to ${link.label} page`}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.id}
                  onClick={() => handleSectionClick(link.id)}
                  className="text-left text-gray-900 hover:text-primary-700 font-medium transition-all duration-200 py-2 px-2 rounded-lg hover:bg-gray-100 focus:outline-none"
                  aria-label={`Navigate to ${link.label} section`}
                >
                  {link.label}
                </button>
              )
            )}
            <div className="flex flex-col gap-3 pt-3 border-t border-gray-200">
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-left text-gray-900 hover:text-primary-700 font-medium transition-all duration-200 py-2 px-2 rounded-lg hover:bg-gray-100 focus:outline-none"
                aria-label="Login to your account"
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="w-full focus:outline-none rounded-lg"
                aria-label="Sign up for ReviveRide"
              >
                <Button className="w-full">Sign Up</Button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
