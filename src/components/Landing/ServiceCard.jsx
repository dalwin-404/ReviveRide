import React from 'react';
import { motion } from 'framer-motion';

/**
 * ID Badge-style Service Card Component
 * Mimics a physical ID badge/conference pass with tab and hole punch
 * Enhanced with smooth animations
 */
const ServiceCard = ({
  icon: Icon,
  title,
  description,
  features = [],
  index = 0,
  isActive = false,
}) => {
  return (
    <motion.div
      className="relative bg-white rounded-lg shadow-lg w-full max-w-sm mx-auto border border-gray-100"
      style={{
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
      role="article"
      aria-label={`Service: ${title}`}
      animate={{
        boxShadow: isActive
          ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(59, 130, 246, 0.1)'
          : '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }}
      transition={{
        duration: 0.3,
        ease: 'easeOut',
      }}
    >
      {/* Tab with Hole Punch - Protruding from top center */}
      <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-20 h-5 bg-white rounded-t-lg shadow-sm flex items-center justify-center border-t border-l border-r border-gray-200">
        {/* Hole punch circle */}
        <div className="w-2.5 h-2.5 rounded-full bg-gray-100 border border-gray-300 shadow-inner"></div>
      </div>

      {/* Card Content */}
      <div className="pt-7 pb-6 px-6">
        {/* Icon */}
        <div className="w-16 h-16 bg-primary-50 rounded-lg flex items-center justify-center mb-5 mx-auto border border-primary-100">
          <Icon size={32} className="text-primary-600" aria-hidden="true" />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-semibold text-gray-900 mb-3 text-center tracking-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 mb-5 leading-relaxed text-center text-sm font-normal">
          {description}
        </p>

        {/* Divider */}
        <div className="h-px bg-gray-200 mb-5"></div>

        {/* Features List */}
        {features.length > 0 && (
          <ul className="space-y-2.5" aria-label={`Features for ${title}`}>
            {features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-gray-700"
              >
                <span
                  className="text-primary-600 mt-0.5 flex-shrink-0 font-medium"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="leading-relaxed font-normal">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
};

export default ServiceCard;
