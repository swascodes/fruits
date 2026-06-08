import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #1a237e 0%, #42a5f5 40%, #81d4fa 70%, #b3e5fc 100%)',
        }}
      />

      {/* Stars (subtle, top area only) */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute bg-white"
          style={{
            width: 2,
            height: 2,
            top: `${Math.random() * 25}%`,
            left: `${Math.random() * 100}%`,
            opacity: 0.4 + Math.random() * 0.4,
            animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Sun */}
      <div
        className="absolute"
        style={{
          width: 48,
          height: 48,
          top: '8%',
          right: '15%',
          background: '#fdd835',
          boxShadow: '0 0 20px 8px rgba(253, 216, 53, 0.4)',
          imageRendering: 'pixelated',
        }}
      />

      {/* Clouds */}
      {[
        { top: '12%', left: '-5%', delay: '0s', duration: '45s', scale: 1 },
        { top: '18%', left: '20%', delay: '5s', duration: '55s', scale: 0.8 },
        { top: '8%', left: '50%', delay: '12s', duration: '50s', scale: 1.2 },
        { top: '22%', left: '70%', delay: '8s', duration: '60s', scale: 0.7 },
      ].map((cloud, i) => (
        <div
          key={`cloud-${i}`}
          className="absolute"
          style={{
            top: cloud.top,
            left: cloud.left,
            transform: `scale(${cloud.scale})`,
            animation: `cloudDrift ${cloud.duration} linear infinite`,
            animationDelay: cloud.delay,
          }}
        >
          <CloudSvg />
        </div>
      ))}

      {/* Distant mountains / hills */}
      <div
        className="absolute w-full"
        style={{
          bottom: '22%',
          height: '12%',
        }}
      >
        <svg viewBox="0 0 320 40" className="w-full h-full" preserveAspectRatio="none" style={{ imageRendering: 'pixelated' }}>
          <rect x="0" y="20" width="40" height="20" fill="#2e7d32" />
          <rect x="30" y="10" width="50" height="30" fill="#388e3c" />
          <rect x="70" y="15" width="30" height="25" fill="#2e7d32" />
          <rect x="90" y="5" width="60" height="35" fill="#388e3c" />
          <rect x="140" y="18" width="40" height="22" fill="#2e7d32" />
          <rect x="170" y="8" width="50" height="32" fill="#388e3c" />
          <rect x="210" y="14" width="35" height="26" fill="#2e7d32" />
          <rect x="235" y="6" width="45" height="34" fill="#388e3c" />
          <rect x="270" y="16" width="50" height="24" fill="#2e7d32" />
        </svg>
      </div>

      {/* Grass layer */}
      <div
        className="absolute w-full"
        style={{
          bottom: 0,
          height: '22%',
          imageRendering: 'pixelated',
        }}
      >
        {/* Grass top strip */}
        <div
          className="w-full"
          style={{
            height: '20%',
            background: 'repeating-linear-gradient(90deg, #4caf50 0px, #4caf50 8px, #66bb6a 8px, #66bb6a 16px)',
          }}
        />
        {/* Dirt body */}
        <div
          className="w-full"
          style={{
            height: '80%',
            background: 'repeating-linear-gradient(90deg, #8d6e63 0px, #8d6e63 8px, #795548 8px, #795548 16px)',
            backgroundSize: '16px 16px',
          }}
        >
          {/* Dirt texture spots */}
          <div className="relative w-full h-full overflow-hidden">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={`dirt-${i}`}
                className="absolute"
                style={{
                  width: 8,
                  height: 8,
                  background: '#6d4c41',
                  top: `${15 + Math.random() * 70}%`,
                  left: `${Math.random() * 95}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Perspective lines for depth */}
      <div
        className="absolute w-full pointer-events-none"
        style={{
          bottom: '22%',
          height: '50%',
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <line x1="50" y1="0" x2="0" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" />
          <line x1="50" y1="0" x2="100" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" />
          <line x1="50" y1="0" x2="25" y2="100" stroke="rgba(255,255,255,0.02)" strokeWidth="0.2" />
          <line x1="50" y1="0" x2="75" y2="100" stroke="rgba(255,255,255,0.02)" strokeWidth="0.2" />
        </svg>
      </div>
    </div>
  );
};

const CloudSvg: React.FC = () => (
  <svg viewBox="0 0 48 20" width="96" height="40" style={{ imageRendering: 'pixelated' }}>
    <rect x="8" y="4" width="8" height="8" fill="rgba(255,255,255,0.9)" />
    <rect x="16" y="0" width="8" height="8" fill="rgba(255,255,255,0.9)" />
    <rect x="24" y="4" width="8" height="8" fill="rgba(255,255,255,0.9)" />
    <rect x="4" y="8" width="40" height="8" fill="rgba(255,255,255,0.85)" />
    <rect x="8" y="12" width="32" height="4" fill="rgba(255,255,255,0.75)" />
  </svg>
);

export default Background;
