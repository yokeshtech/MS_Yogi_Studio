import { type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 26,
}: EditorialRevealProps) {
  const { prefersReducedMotion } = useDeviceCapabilities();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
}

/**
 * Lightweight GPU-accelerated 3D perspective tilt.
 * Uses Framer Motion values so pointer movement never triggers React re-renders.
 * Automatically disabled on mobile/touch or when prefers-reduced-motion is enabled.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 6,
  scaleOnHover = 1.015,
}: Tilt3DProps) {
  const { enable3DInteractive } = useDeviceCapabilities();
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  if (!enable3DInteractive) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`perspective-1200 ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: scaleOnHover }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <EditorialReveal className={`flex flex-col max-w-4xl ${alignment} ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="h-[1px] w-7 bg-[var(--accent-text)]" aria-hidden="true" />
        <span className="font-lemon text-[10px] sm:text-[10.5px] uppercase tracking-[0.24em] font-medium text-gold-metallic">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] tracking-[-0.015em] text-heading-premium pr-1">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-[var(--text-secondary)] max-w-2xl font-light">
          {subtitle}
        </p>
      )}
    </EditorialReveal>
  );
}
