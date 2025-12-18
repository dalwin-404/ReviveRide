import React from 'react';
import jiffyLubeLogo from '../../assets/clients/Jiffy Lube_idy9hp5TIL_0.svg';
import firestoneLogo from '../../assets/clients/Firestone.png';
import midasLogo from '../../assets/clients/Midas_idKPVrJ-JJ_0.svg';
import advancedAutoLogo from '../../assets/clients/Advance Auto Parts_Logo_0.svg';
import michelinLogo from '../../assets/clients/Michelin_Logo_0.svg';
import pepBoysLogo from '../../assets/clients/Pep Boys.png';
import valvolineLogo from '../../assets/clients/Valvoline Instant Oil Change_idb718SxNL_0.svg';

/**
 * Trusted Services / Partners section
 * Displays logos of trusted partners/service providers
 */
const TrustedServices = () => {
  // Partner/service provider brands with their logos
  const partners = [
    { name: 'Jiffy Lube', logo: jiffyLubeLogo },
    { name: 'Firestone', logo: firestoneLogo },
    { name: 'Midas', logo: midasLogo },
    { name: 'Advanced Auto', logo: advancedAutoLogo },
    { name: 'Michelin', logo: michelinLogo },
    { name: 'Pep Boys', logo: pepBoysLogo },
    { name: 'Valvoline', logo: valvolineLogo },
  ];

  // SVG patterns for background
  const backgroundPattern = `data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='40' height='40' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 40 0 L 0 0 0 40' fill='none' stroke='%231e3a5a' stroke-width='0.5' opacity='0.15'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E`;

  const automotiveIcons = `data:image/svg+xml,%3Csvg width='1200' height='600' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.05' fill='none' stroke='%230ea5e9' stroke-width='1.5'%3E%3Cpath d='M 100 150 L 120 130 L 140 150 L 140 180 L 100 180 Z'/%3E%3Ccircle cx='110' cy='165' r='8'/%3E%3Ccircle cx='130' cy='165' r='8'/%3E%3Cpath d='M 250 140 L 280 140 L 290 160 L 290 180 L 250 180 Z'/%3E%3Cpath d='M 400 140 L 420 120 L 440 140 L 450 160 L 450 180 L 400 180 Z'/%3E%3Cpath d='M 550 150 L 570 130 L 580 150 L 580 180 L 550 180 Z'/%3E%3Cpath d='M 700 140 L 720 120 L 740 140 L 750 160 L 750 180 L 700 180 Z'/%3E%3Cpath d='M 900 150 L 920 130 L 940 150 L 940 180 L 900 180 Z'/%3E%3Cpath d='M 1050 140 L 1070 120 L 1090 140 L 1100 160 L 1100 180 L 1050 180 Z'/%3E%3C/g%3E%3Cg opacity='0.04'%3E%3Ccircle cx='200' cy='100' r='30' fill='none' stroke='%2314b8a6' stroke-width='2'/%3E%3Cpath d='M 200 70 L 200 130 M 170 100 L 230 100' stroke='%2314b8a6' stroke-width='2'/%3E%3Cpath d='M 200 85 L 185 100 L 200 115 L 215 100 Z' fill='%2314b8a6'/%3E%3Ccircle cx='600' cy='100' r='30' fill='none' stroke='%2314b8a6' stroke-width='2'/%3E%3Cpath d='M 600 70 L 600 130 M 570 100 L 630 100' stroke='%2314b8a6' stroke-width='2'/%3E%3Cpath d='M 600 85 L 585 100 L 600 115 L 615 100 Z' fill='%2314b8a6'/%3E%3Ccircle cx='1000' cy='100' r='30' fill='none' stroke='%2314b8a6' stroke-width='2'/%3E%3Cpath d='M 1000 70 L 1000 130 M 970 100 L 1030 100' stroke='%2314b8a6' stroke-width='2'/%3E%3Cpath d='M 1000 85 L 985 100 L 1000 115 L 1015 100 Z' fill='%2314b8a6'/%3E%3C/g%3E%3Cg opacity='0.05'%3E%3Cpath d='M 350 200 L 370 180 L 390 200 L 390 220 L 350 220 Z' fill='none' stroke='%230ea5e9' stroke-width='2'/%3E%3Cpath d='M 750 200 L 770 180 L 790 200 L 790 220 L 750 220 Z' fill='none' stroke='%230ea5e9' stroke-width='2'/%3E%3C/g%3E%3Cg opacity='0.03'%3E%3Cpath d='M 150 300 L 160 290 L 170 300 L 170 320 L 150 320 Z' fill='none' stroke='%2314b8a6' stroke-width='1.5'/%3E%3Cpath d='M 155 310 L 165 310' stroke='%2314b8a6' stroke-width='1.5'/%3E%3Cpath d='M 450 300 L 460 290 L 470 300 L 470 320 L 450 320 Z' fill='none' stroke='%2314b8a6' stroke-width='1.5'/%3E%3Cpath d='M 750 300 L 760 290 L 770 300 L 770 320 L 750 320 Z' fill='none' stroke='%2314b8a6' stroke-width='1.5'/%3E%3Cpath d='M 1050 300 L 1060 290 L 1070 300 L 1070 320 L 1050 320 Z' fill='none' stroke='%2314b8a6' stroke-width='1.5'/%3E%3C/g%3E%3C/svg%3E`;

  return (
    <section
      className="py-12 lg:py-16 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e3a5a 100%)',
      }}
    >
      {/* Background Pattern Layer */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("${backgroundPattern}")`,
          backgroundSize: '200px 200px',
        }}
        aria-hidden="true"
      />

      {/* Automotive Icons Layer */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${automotiveIcons}")`,
          backgroundSize: '1200px 600px',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
        aria-hidden="true"
      />

      {/* Gradient Overlay for smooth blending */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.5) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-gray-300 uppercase tracking-wider">
            Trusted by Leading Service Providers
          </p>
        </div>

        {/* Partners Slider */}
        <div className="slider-container">
          <div className="slider">
            <div className="slide-track">
              {/* First set of slides */}
              {partners.map((partner, index) => (
                <div key={`first-${index}`} className="slide">
                  <div className="flex items-center justify-center h-full p-4">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="h-12 w-auto object-contain max-w-full opacity-80 hover:opacity-100 transition-opacity duration-200"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless infinite loop */}
              {partners.map((partner, index) => (
                <div key={`second-${index}`} className="slide">
                  <div className="flex items-center justify-center h-full p-4">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="h-12 w-auto object-contain max-w-full opacity-80 hover:opacity-100 transition-opacity duration-200"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedServices;
