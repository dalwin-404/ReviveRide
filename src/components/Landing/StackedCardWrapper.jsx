import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Stacked Card Wrapper Component with Framer Motion
 * Handles ID badge-style stacking with spring physics and gestures
 * Next/previous cards peek out left/right behind the active card
 */
const StackedCardWrapper = ({ children, index, activeIndex, totalCards, onCardChange }) => {
  // Calculate stack position relative to active card
  const getStackPosition = () => {
    let relativePosition = index - activeIndex;
    
    // Normalize for infinite loop
    if (relativePosition > totalCards / 2) {
      relativePosition -= totalCards;
    } else if (relativePosition < -totalCards / 2) {
      relativePosition += totalCards;
    }

    return relativePosition;
  };

  const stackPosition = getStackPosition();
  const isActive = stackPosition === 0;
  const isNext = stackPosition === 1;
  const isPrevious = stackPosition === -1;

  // Motion values for drag
  const x = useMotionValue(0);
  const rotate = useSpring(useTransform(x, [-200, 200], [-15, 15]), {
    stiffness: 300,
    damping: 30,
  });

  // Spring animation for position - smoother and more visible
  const springConfig = {
    type: 'spring',
    stiffness: 250,
    damping: 25,
    mass: 0.9,
  };

  // Enhanced transition for active card changes
  const activeCardTransition = {
    type: 'spring',
    stiffness: 280,
    damping: 22,
    mass: 0.8,
  };

  // Drag spring config for snappy feel
  const dragSpringConfig = {
    type: 'spring',
    stiffness: 400,
    damping: 25,
  };

  // Calculate position based on stack position
  const getPosition = () => {
    if (isActive) {
      return {
        x: 0,
        y: -10, // Slight lift when active for emphasis
        scale: 1.05, // Slightly larger when active
        zIndex: totalCards,
        opacity: 1,
        rotateY: 0,
      };
    } else if (isNext) {
      // Next card peeks out to the right
      return {
        x: 60,
        y: 15,
        scale: 0.88,
        zIndex: totalCards - 1,
        opacity: 0.9,
        rotateY: -12,
      };
    } else if (isPrevious) {
      // Previous card peeks out to the left
      return {
        x: -60,
        y: 15,
        scale: 0.88,
        zIndex: totalCards - 2,
        opacity: 0.9,
        rotateY: 12,
      };
    } else {
      // Other cards further back
      const depth = Math.abs(stackPosition);
      const sideOffset = stackPosition > 0 ? 60 : -60;
      return {
        x: sideOffset + (depth - 1) * 15,
        y: 15 + (depth - 1) * 20,
        scale: 0.8 - (depth - 1) * 0.05,
        zIndex: totalCards - depth - 2,
        opacity: Math.max(0.2, 0.7 - (depth - 1) * 0.2),
        rotateY: stackPosition > 0 ? -12 : 12,
      };
    }
  };

  const position = getPosition();

  // Handle drag end
  const handleDragEnd = (event, info) => {
    const threshold = 100; // Minimum drag distance
    
    if (Math.abs(info.offset.x) > threshold) {
      if (info.offset.x > 0) {
        // Swiped right - go to previous card
        onCardChange(index - 1 < 0 ? totalCards - 1 : index - 1);
      } else {
        // Swiped left - go to next card
        onCardChange((index + 1) % totalCards);
      }
    }
    
    // Reset position
    x.set(0);
  };

  // Only allow dragging on active card
  const dragEnabled = isActive;

  return (
    <motion.div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{
        x: isActive ? x : undefined,
        y: position.y,
        scale: position.scale,
        zIndex: position.zIndex,
        opacity: position.opacity,
        rotateY: isActive ? rotate : position.rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      animate={{
        x: isActive ? undefined : position.x, // Active card x is controlled by drag motion value
        y: position.y,
        scale: position.scale,
        opacity: position.opacity,
        rotateY: isActive ? undefined : position.rotateY, // Active card rotateY is controlled by drag motion value
      }}
      transition={isActive ? activeCardTransition : springConfig}
      initial={false}
      drag={dragEnabled ? 'x' : false}
      dragConstraints={{ left: -300, right: 300 }}
      dragElastic={0.3}
      dragTransition={dragSpringConfig}
      onDragEnd={handleDragEnd}
      whileDrag={{ 
        scale: 1.08,
        zIndex: totalCards + 1,
        cursor: 'grabbing',
        y: -15, // Lift more when dragging
      }}
      whileHover={isActive ? {
        scale: 1.08,
        y: -15,
        transition: { duration: 0.2 }
      } : {}}
      onClick={() => {
        if (!isActive && onCardChange) {
          onCardChange(index);
        }
      }}
    >
      {React.cloneElement(children, { isActive })}
    </motion.div>
  );
};

export default StackedCardWrapper;
