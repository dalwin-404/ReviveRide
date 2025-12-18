import React, { useState, useRef } from 'react';
import technologyVideo from '../../assets/video/Convenience & technology.mp4';
import performanceVideo from '../../assets/video/Track. Manage. Relax..mp4';
import designVideo from '../../assets/video/Trusted_Car_Repairs.mp4';

/**
 * Video Tabs section component
 * Displays tabbed navigation with videos for Technology, Performance, and Design
 * Enhanced with animations, drag/swipe functionality, and accessibility
 */
const VideoTabs = () => {
  const [activeTab, setActiveTab] = useState('Convenience & technology');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const videoContainerRef = useRef(null);

  const tabs = [
    {
      id: 'Convenience & technology',
      label: 'Book Nearby Services Instantly',
      video: technologyVideo,
    },
    {
      id: 'Track. Manage. Relax.',
      label: 'Trusted Car Repairs',
      video: performanceVideo,
    },
    {
      id: 'Trusted Car Repairs',
      label: "Track Your Vehicle's Health",
      video: designVideo,
    },
  ];

  const activeTabData = tabs.find((tab) => tab.id === activeTab);
  const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);

  // Handle drag start
  const handleDragStart = (clientX) => {
    setIsDragging(true);
    setDragStart(clientX);
    setDragOffset(0);
  };

  // Mouse event handlers
  const handleMouseDown = (e) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const handleMouseMove = React.useCallback(
    (e) => {
      if (!isDragging) return;
      const offset = e.clientX - dragStart;
      setDragOffset(offset);
    },
    [isDragging, dragStart]
  );

  const handleMouseUp = React.useCallback(() => {
    if (!isDragging) return;

    const threshold = 100; // Minimum drag distance to trigger navigation
    const currentIdx = tabs.findIndex((tab) => tab.id === activeTab);

    if (Math.abs(dragOffset) > threshold) {
      if (dragOffset > 0 && currentIdx > 0) {
        // Dragged right - go to previous video
        setActiveTab(tabs[currentIdx - 1].id);
      } else if (dragOffset < 0 && currentIdx < tabs.length - 1) {
        // Dragged left - go to next video
        setActiveTab(tabs[currentIdx + 1].id);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
  }, [isDragging, dragOffset, activeTab]);

  // Touch event handlers
  const handleTouchStart = (e) => {
    handleDragStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const offset = e.touches[0].clientX - dragStart;
    setDragOffset(offset);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    const threshold = 100;
    const currentIdx = tabs.findIndex((tab) => tab.id === activeTab);

    if (Math.abs(dragOffset) > threshold) {
      if (dragOffset > 0 && currentIdx > 0) {
        setActiveTab(tabs[currentIdx - 1].id);
      } else if (dragOffset < 0 && currentIdx < tabs.length - 1) {
        setActiveTab(tabs[currentIdx + 1].id);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
  };

  // Add global mouse event listeners
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <section
      className="py-12 sm:py-16 lg:py-24 bg-gray-100"
      aria-labelledby="video-tabs-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <div className="inline-flex bg-white rounded-lg p-1 shadow-md">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white shadow-md'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                aria-label={`Switch to ${tab.label} tab`}
                aria-pressed={activeTab === tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Video Container */}
        <div className="flex justify-center">
          <div
            ref={videoContainerRef}
            className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gray-900 animate-fade-in cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{
              transform: isDragging
                ? `translateX(${dragOffset}px)`
                : 'translateX(0)',
              transition: isDragging ? 'none' : 'transform 0.3s ease-out',
            }}
          >
            <video
              key={activeTab}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover pointer-events-none"
              aria-label={`${activeTabData?.label} video`}
            >
              <source src={activeTabData?.video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Gradient overlay for better visual appeal */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

            {/* Drag indicator */}
            {isDragging && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-black/50 backdrop-blur-sm rounded-lg px-6 py-3 text-white font-semibold">
                  {dragOffset > 0
                    ? '← Previous'
                    : dragOffset < 0
                    ? 'Next →'
                    : ''}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tab Label Below Video */}
        <div className="text-center mt-6 sm:mt-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {activeTabData?.label}
          </h3>
        </div>
      </div>
    </section>
  );
};

export default VideoTabs;
