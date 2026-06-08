import React, { useEffect, useState } from 'react';
import { ParticleData } from '../types';

interface ParticlesProps {
  particles: ParticleData[];
}

interface ParticleInstance {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

const PARTICLE_COUNT = 10;

const Particles: React.FC<ParticlesProps> = ({ particles }) => {
  const [instances, setInstances] = useState<ParticleInstance[]>([]);

  useEffect(() => {
    if (particles.length === 0) return;

    const latest = particles[particles.length - 1];
    const newParticles: ParticleInstance[] = Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / PARTICLE_COUNT + (Math.random() - 0.5) * 0.5;
      const speed = 2 + Math.random() * 4;
      return {
        id: `${latest.id}-${i}`,
        x: latest.x,
        y: latest.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        color: latest.color,
        size: 3 + Math.random() * 5,
        life: 1,
      };
    });

    setInstances((prev) => [...prev, ...newParticles]);

    // Animate particles
    let frame: number;
    const animate = () => {
      setInstances((prev) => {
        const updated = prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.15, // gravity
            life: p.life - 0.025,
          }))
          .filter((p) => p.life > 0);
        return updated;
      });
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [particles.length]);

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {instances.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.life,
            transform: `rotate(${p.life * 360}deg)`,
            imageRendering: 'pixelated',
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
