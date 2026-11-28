import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import Button from '../../imports/Buttonnnnn1';
import ClipPathGroup from '../../imports/ClipPathGroup';

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isProjectHovered, setIsProjectHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 20, stiffness: 500, mass: 0.3 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);
    
    const handleProjectEnter = () => setIsProjectHovered(true);
    const handleProjectLeave = () => setIsProjectHovered(false);

    // Track mouse movement
    window.addEventListener('mousemove', moveCursor);

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll(
      'a, button, [role="button"], input, textarea, select, .cursor-pointer'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    // Add specific listeners for project cards
    const projectCards = document.querySelectorAll('[data-cursor-project]');
    projectCards.forEach((el) => {
      el.addEventListener('mouseenter', handleProjectEnter);
      el.addEventListener('mouseleave', handleProjectLeave);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      projectCards.forEach((el) => {
        el.removeEventListener('mouseenter', handleProjectEnter);
        el.removeEventListener('mouseleave', handleProjectLeave);
      });
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: '-50%',
        translateY: '-50%',
        mixBlendMode: isProjectHovered ? 'normal' : 'difference',
      }}
    >
      <div className="relative w-[120px] h-[60px]">
        {/* Default State - Arrow cursor */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: isHovered || isProjectHovered ? 0 : 1,
            scale: isHovered || isProjectHovered ? 0.6 : 1,
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <DefaultCursor />
        </motion.div>

        {/* Hovered State - Arrow cursor */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: isHovered && !isProjectHovered ? 1 : 0,
            scale: isHovered && !isProjectHovered ? 1 : 0.6,
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <HoveredCursor />
        </motion.div>

        {/* Project Hover State - View button */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isProjectHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectHoverCursor />
        </motion.div>
      </div>
    </motion.div>
  );
}

function DefaultCursor() {
  return (
    <motion.div 
      className="relative w-[24px] h-[24px]"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <ClipPathGroup />
    </motion.div>
  );
}

function HoveredCursor() {
  return (
    <motion.div 
      className="relative w-[24px] h-[24px]"
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <ClipPathGroup />
    </motion.div>
  );
}

function ProjectHoverCursor() {
  return (
    <div className="relative w-[64px] h-[32px]">
      <Button />
    </div>
  );
}