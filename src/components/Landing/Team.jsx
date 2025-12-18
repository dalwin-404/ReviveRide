import React, { useState } from 'react';
import { motion } from 'framer-motion';
// Import team member images
import danielBrownImage from '../../assets/team/daniel-brown.jpg';
import joshWesleyImage from '../../assets/team/josh-wesley.jpg';
import rahulChenImage from '../../assets/team/rahul-chen_compressed.jpg';
import sarahJohnsonImage from '../../assets/team/sarah-johnson.jpg';
import chrisAndersonImage from '../../assets/team/chris-anderson.jpg';
import emilySmithImage from '../../assets/team/emily-smith.jpg';
import jenniferLauraImage from '../../assets/team/jennifer-laura.jpg';
import jeremiahSmithImage from '../../assets/team/jeremiah-smith.jpg';
import saraKhanImage from '../../assets/team/sara-khan.jpg';
// Import background image
import backgroundTeamImage from '../../assets/team/background-team.png';

/**
 * Team Section Component
 * Displays team members in a diamond/rotated grid layout with hover effects
 * Note: Team member images should have transparent backgrounds
 */
const Team = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Team members data - Update with your actual team members
  const teamMembers = [
    // Row 1
    {
      name: 'Daniel Brown',
      role: 'Founder & CEO',
      image: danielBrownImage,
    },
    {
      name: 'Josh Wesley',
      role: 'Co-Founder & CTO',
      image: joshWesleyImage,
    },
    {
      name: 'Rahul Patel',
      role: 'Frontend Developer',
      image: rahulChenImage,
    },
    // Row 2
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      image: sarahJohnsonImage,
    },
    {
      name: 'Chris Anderson',
      role: 'Lead Developer',
      image: chrisAndersonImage,
    },
    {
      name: 'Emily Smith',
      role: 'UX Designer',
      image: emilySmithImage,
    },
    // Row 3
    {
      name: 'Jennifer Laura',
      role: 'Backend Engineer',
      image: jenniferLauraImage,
    },
    {
      name: 'Jeremiah Nair',
      role: 'Operations Lead',
      image: jeremiahSmithImage,
    },
    {
      name: 'Sara Khan',
      role: 'Marketing Lead',
      image: saraKhanImage,
    },
  ];

  // Split team members into rows
  const rows = [
    teamMembers.slice(0, 3),
    teamMembers.slice(3, 6),
    teamMembers.slice(6, 9),
  ];

  return (
    <section
      className="py-12 sm:py-16 lg:py-24 relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundTeamImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay for better text readability */}
      <div
        className="absolute inset-0 bg-white/50 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Our Team
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Meet the talented individuals behind ReviveRide
          </p>
        </div>

        <div className="flex justify-center">
          {/* Team Grid */}
          <div className="w-full max-w-5xl">
            {/* Team Members Grid - Rotated Layout */}
            <div className="relative min-h-[600px] lg:min-h-[800px] flex items-center justify-center lg:py-12 overflow-hidden">
              <ul className="team-members-list list-none p-0 m-0 w-full max-w-5xl mx-auto">
                {rows.map((row, rowIndex) => (
                  <li
                    key={rowIndex}
                    className={`team-row flex justify-center items-center clear-both ${
                      rowIndex === 1
                        ? 'lg:ml-[20%]'
                        : rowIndex === 2
                        ? 'lg:ml-[40%]'
                        : ''
                    }`}
                  >
                    {row.map((member, memberIndex) => {
                      const globalIndex = rowIndex * 3 + memberIndex;
                      const isHovered = hoveredIndex === globalIndex;

                      return (
                        <motion.div
                          key={globalIndex}
                          className="team-member cursor-pointer lg:w-[25%] lg:min-w-[180px] w-[30%] sm:w-[48%] m-1"
                          onMouseEnter={() => setHoveredIndex(globalIndex)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="relative overflow-hidden bg-gray-200 rounded-lg aspect-square p-1.5 lg:p-2">
                            <motion.img
                              src={member.image}
                              alt={member.name}
                              className="team-member-img w-full h-full object-cover block"
                              style={{
                                transform:
                                  'rotate(45deg) translate(0, 15px) scale(1.2)',
                              }}
                              animate={{
                                transform: isHovered
                                  ? 'rotate(45deg) translate(0, 10px) scale(1.25)'
                                  : 'rotate(45deg) translate(0, 15px) scale(1.2)',
                              }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                            />

                            {/* Overlay gradient */}
                            <motion.div
                              className="absolute inset-0 z-10 team-overlay"
                              style={{
                                backgroundImage:
                                  'linear-gradient(45deg, rgba(59, 130, 246, 0.8) 50%, transparent 50%)',
                              }}
                              animate={{
                                opacity: isHovered ? 1 : 0,
                                visibility: isHovered ? 'visible' : 'hidden',
                              }}
                              transition={{ duration: 0.2 }}
                            />

                            {/* Member Info */}
                            <motion.div
                              className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center team-info px-2"
                              animate={{
                                opacity: isHovered ? 1 : 0,
                                visibility: isHovered ? 'visible' : 'hidden',
                              }}
                              transition={{ duration: 0.2 }}
                            >
                              <motion.h3
                                className="text-white uppercase text-xs lg:text-sm font-medium mb-1 leading-tight"
                                style={{
                                  maxWidth: '90%',
                                  wordWrap: 'break-word',
                                }}
                                animate={{
                                  y: isHovered ? 0 : -100,
                                  opacity: isHovered ? 1 : 0,
                                }}
                                transition={{ duration: 0.2, delay: 0.05 }}
                              >
                                {member.name}
                              </motion.h3>
                              <motion.p
                                className="text-white text-[10px] lg:text-xs font-light leading-tight"
                                style={{
                                  maxWidth: '95%',
                                  wordWrap: 'break-word',
                                  lineHeight: '1.2',
                                }}
                                animate={{
                                  y: isHovered ? 0 : 150,
                                  opacity: isHovered ? 1 : 0,
                                }}
                                transition={{ duration: 0.2, delay: 0.05 }}
                              >
                                {member.role}
                              </motion.p>
                            </motion.div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
