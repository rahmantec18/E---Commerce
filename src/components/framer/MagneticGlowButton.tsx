import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';

interface MagneticGlowButtonProps {
  text: string;
  onClick?: () => void;
  animationStyle?: 'spin' | 'spotlight';
  glowColor?: string;
  outerGlowColor?: string;
  showOuterGlow?: boolean;
  innerColor?: string;
  textColor?: string;
  borderWidth?: number;
  radius?: number;
  spotlightSize?: number;
  spinSpeed?: number;
  enableGlass?: boolean;
  glassColor?: string;
  className?: string;
  icon?: React.ReactNode;
}

export const MagneticGlowButton: React.FC<MagneticGlowButtonProps> = ({
  text,
  onClick,
  animationStyle = 'spotlight',
  glowColor = '#FF4D2A',
  outerGlowColor = 'rgba(255, 77, 42, 0.28)',
  showOuterGlow = true,
  innerColor = '#0D0D0F',
  textColor = '#FFFFFF',
  borderWidth = 1.5,
  radius = 999,
  spotlightSize = 150,
  spinSpeed = 3,
  enableGlass = false,
  glassColor = 'rgba(13, 13, 15, 0.72)',
  className = '',
  icon,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightBg = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 100%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`relative inline-flex cursor-pointer items-center justify-center overflow-hidden ${className}`}
      style={{
        padding: borderWidth,
        borderRadius: radius,
        boxShadow: showOuterGlow ? `0px 14px 34px 0px ${outerGlowColor}` : 'none',
      }}
    >
      {animationStyle === 'spin' && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: spinSpeed, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: `conic-gradient(from 0deg, transparent 0%, ${glowColor} 22%, transparent 50%)`,
          }}
        />
      )}

      {animationStyle === 'spotlight' && (
        <motion.div
          animate={{ opacity: isHovered ? 1 : 0.25 }}
          transition={{ duration: 0.28 }}
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlightBg }}
        />
      )}

      <span
        className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap px-7 py-3.5 text-sm font-semibold tracking-wide"
        style={{
          background: enableGlass ? glassColor : innerColor,
          backdropFilter: enableGlass ? 'blur(20px)' : undefined,
          WebkitBackdropFilter: enableGlass ? 'blur(20px)' : undefined,
          borderRadius: Math.max(0, radius - borderWidth),
          color: textColor,
        }}
      >
        {icon}
        {text}
      </span>
    </motion.button>
  );
};
