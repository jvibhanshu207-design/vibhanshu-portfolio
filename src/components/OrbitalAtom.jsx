import { useId } from 'react';
import { motion } from 'framer-motion';

const ORBITS = [
  {
    key: 'emerald',
    angle: 35,
    dotColor: '#10B981',
    dur: '2.6s',
    begin: '0s',
  },
  {
    key: 'amber',
    angle: -35,
    dotColor: '#F59E0B',
    dur: '3.1s',
    begin: '-1.1s',
  },
  {
    key: 'rose',
    angle: 88,
    dotColor: '#F43F5E',
    dur: '2.9s',
    begin: '-2.0s',
  },
];

const ELLIPSE_PATH = 'M 112 0 A 112 44 0 1 1 -112 0 A 112 44 0 1 1 112 0';

/**
 * Animated 3-ring orbital atom with glowing cyan core and three colored
 * orbiting electrons (emerald, amber, rose).
 */
export function OrbitalAtom({ size = 240, className = '' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Soft ambient core glow */}
      <div className="pointer-events-none absolute h-24 w-24 rounded-full bg-sky-400/25 blur-2xl" />

      <motion.svg
        viewBox="-140 -140 280 280"
        className="h-full w-full overflow-visible"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          {ORBITS.map((orbit) => (
            <linearGradient
              key={orbit.key}
              id={`${uid}-${orbit.key}`}
              x1="-112"
              y1="0"
              x2="112"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(148, 163, 184, 0.14)" />
              <stop offset="50%" stopColor="rgba(148, 163, 184, 0.65)" />
              <stop offset="100%" stopColor="rgba(148, 163, 184, 0.14)" />
            </linearGradient>
          ))}
          <radialGradient id={`${uid}-core`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="60%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </radialGradient>
        </defs>

        {/* Three tilted elliptical orbits with moving electron dots */}
        {ORBITS.map((orbit) => (
          <g key={orbit.key} transform={`rotate(${orbit.angle})`}>
            <ellipse
              cx="0"
              cy="0"
              rx="112"
              ry="44"
              stroke={`url(#${uid}-${orbit.key})`}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle r="7.5" fill={orbit.dotColor}>
              <animateMotion
                dur={orbit.dur}
                begin={orbit.begin}
                repeatCount="indefinite"
                path={ELLIPSE_PATH}
              />
            </circle>
          </g>
        ))}

        {/* Pulsing central cyan nucleus */}
        <motion.circle
          cx="0"
          cy="0"
          r="24"
          fill={`url(#${uid}-core)`}
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>
    </div>
  );
}
