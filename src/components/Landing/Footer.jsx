import React from 'react';
import { Link } from 'react-router-dom';
import {
  Car,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import { useBrand } from '../../contexts/BrandContext';

/**
 * Footer component
 * Contains links, contact info, and social media icons
 * Enhanced with animations and accessibility
 */
const Footer = () => {
  const { logos, loading: brandLoading } = useBrand();
  
  const footerLinks = {
    product: [
      { label: 'Features', href: '#services' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'AI Assistant', href: '#ai-assistant' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Blog', href: '#blog' },
      { label: 'Careers', href: '#careers' },
      { label: 'Contact', href: '#contact' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Cookie Policy', href: '#cookies' },
      { label: 'GDPR', href: '#gdpr' },
    ],
    support: [
      { label: 'Help Center', href: '#help' },
      { label: 'Documentation', href: '#docs' },
      { label: 'API', href: '#api' },
      { label: 'Status', href: '#status' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://www.twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com', label: 'LinkedIn' },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="text-gray-700 relative overflow-hidden -mt-20 sm:-mt-24 lg:-mt-32 pt-20 sm:pt-24 lg:pt-32"
      role="contentinfo"
      aria-label="Site footer"
      style={{ zIndex: 2 }}
    >
      {/* Footer background that fades in so CTA content can show through the overlap */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(248,250,252,0) 0%, rgba(248,250,252,0) 120px, rgba(248,250,252,0.75) 170px, rgba(248,250,252,1) 240px, rgba(248,250,252,1) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-12 mb-8 sm:mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 animate-fade-in">
            <Link
              to="/"
              className="flex items-center gap-2 mb-4 transition-transform duration-300 hover:scale-105 focus:outline-none rounded-lg p-1"
              aria-label="ReviveRide home"
            >
              {!brandLoading && logos?.logo ? (
                <img
                  src={logos.logo}
                  alt="ReviveRide Logo"
                  className="h-10 w-auto"
                  onError={(e) => {
                    // Fallback to icon if logo fails to load
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div 
                className={`w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-primary-700 ${!brandLoading && logos?.logo ? 'hidden' : ''}`}
              >
                <Car className="text-white" size={24} aria-hidden="true" />
              </div>
              <span className="text-xl font-bold text-gray-900">ReviveRide</span>
            </Link>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
              Professional vehicle service management made simple. Keep your
              vehicles running smoothly with our comprehensive platform.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 sm:space-y-3">
              <a
                href="mailto:contact@reviveride.com"
                className="flex items-center gap-3 text-sm hover:text-gray-900 transition-colors duration-200 focus:outline-none rounded px-1"
                aria-label="Email us at contact@reviveride.com"
              >
                <Mail
                  size={16}
                  className="text-primary-600 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>contact@reviveride.com</span>
              </a>
              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 text-sm hover:text-gray-900 transition-colors duration-200 focus:outline-none rounded px-1"
                aria-label="Call us at +1 (555) 123-4567"
              >
                <Phone
                  size={16}
                  className="text-primary-600 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>+1 (555) 123-4567</span>
              </a>
              <div className="flex items-start gap-3 text-sm">
                <MapPin
                  size={16}
                  className="text-primary-600 mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>123 Auto Service Lane, City, State 12345</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-gray-900 font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
              Product
            </h3>
            <ul className="space-y-2 sm:space-y-3" role="list">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className="text-gray-600 hover:text-gray-900 transition-all duration-200 text-sm focus:outline-none rounded px-1"
                    aria-label={`Navigate to ${link.label}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-gray-900 font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
              Company
            </h3>
            <ul className="space-y-2 sm:space-y-3" role="list">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className="text-gray-600 hover:text-gray-900 transition-all duration-200 text-sm focus:outline-none rounded px-1"
                    aria-label={`Navigate to ${link.label}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-gray-900 font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
              Legal
            </h3>
            <ul className="space-y-2 sm:space-y-3" role="list">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all duration-200 text-sm focus:outline-none rounded px-1"
                    aria-label={`View ${link.label}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-gray-900 font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
              Support
            </h3>
            <ul className="space-y-2 sm:space-y-3" role="list">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all duration-200 text-sm focus:outline-none rounded px-1"
                    aria-label={`View ${link.label}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-xs sm:text-sm text-gray-500 text-center md:text-left">
              © {new Date().getFullYear()} ReviveRide. All rights reserved.
            </p>

            {/* Social Links */}
            <div
              className="flex items-center gap-3 sm:gap-4"
              role="list"
              aria-label="Social media links"
            >
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    to={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${social.label} page`}
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:bg-primary-50 hover:border-primary-200 transition-all duration-300 transform hover:scale-110 focus:outline-none"
                  >
                    <Icon
                      size={18}
                      className="text-gray-600 hover:text-primary-700 transition-colors duration-300"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
