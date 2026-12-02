import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export function ScrollAmbientLight() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.6,
  });

  // Primary electric lime key light sweeps across sections as user scrolls
  const primaryX = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.78, 1],
    ['56vw', '10vw', '62vw', '18vw', '48vw']
  );
  const primaryY = useTransform(
    smoothProgress,
    [0, 0.3, 0.6, 1],
    ['6vh', '38vh', '52vh', '22vh']
  );
  const primaryScale = useTransform(
    smoothProgress,
    [0, 0.3, 0.65, 1],
    [1, 1.18, 0.95, 1.12]
  );
  const primaryOpacity = useTransform(
    smoothProgress,
    [0, 0.22, 0.5, 0.8, 1],
    [0.13, 0.17, 0.12, 0.16, 0.1]
  );

  // Secondary cool steel rim light counter-balances the key light
  const secondaryX = useTransform(
    smoothProgress,
    [0, 0.3, 0.65, 1],
    ['8vw', '66vw', '12vw', '58vw']
  );
  const secondaryY = useTransform(
    smoothProgress,
    [0, 0.4, 0.75, 1],
    ['58vh', '16vh', '62vh', '40vh']
  );
  const secondaryOpacity = useTransform(
    smoothProgress,
    [0, 0.35, 0.7, 1],
    [0.08, 0.12, 0.1, 0.07]
  );

  // Diagonal light beam sweep angle/translation
  const beamX = useTransform(smoothProgress, [0, 1], ['-15vw', '28vw']);

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute top-[8vh] right-[10vw] h-[520px] w-[520px] rounded-full opacity-[0.11] blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212,255,63,0.9) 0%, rgba(212,255,63,0) 70%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle full-viewport architectural grid that catches the moving light */}
      <div className="absolute inset-0 bg-tech-grid opacity-50" />

      {/* Subtle diagonal directional studio light shaft */}
      <motion.div
        style={{ x: beamX }}
        className="absolute -top-[20vh] left-0 h-[140vh] w-[48vw] -rotate-12 bg-gradient-to-r from-transparent via-white/[0.025] to-transparent blur-2xl will-change-transform"
      />

      {/* Primary scroll-reactive electric lime studio light */}
      <motion.div
        style={{
          x: primaryX,
          y: primaryY,
          scale: primaryScale,
          opacity: primaryOpacity,
          background:
            'radial-gradient(circle, rgba(212,255,63,0.85) 0%, rgba(212,255,63,0.22) 38%, rgba(212,255,63,0) 72%)',
        }}
        className="absolute top-0 left-0 h-[560px] w-[560px] rounded-full blur-[110px] sm:h-[680px] sm:w-[680px] will-change-transform"
      />

      {/* Secondary cool neutral rim light */}
      <motion.div
        style={{
          x: secondaryX,
          y: secondaryY,
          opacity: secondaryOpacity,
          background:
            'radial-gradient(circle, rgba(245,245,245,0.65) 0%, rgba(163,163,163,0.18) 42%, rgba(245,245,245,0) 74%)',
        }}
        className="absolute top-0 left-0 h-[460px] w-[460px] rounded-full blur-[120px] sm:h-[580px] sm:w-[580px] will-change-transform"
      />
    </div>
  );
}
