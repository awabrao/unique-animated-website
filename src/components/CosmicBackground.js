import React from 'react';
import { motion } from 'framer-motion';

const CosmicBackground = () => {
  const nebulas = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 300 + 100,
    color: `hsl(${Math.random() * 60 + 200}, 70%, ${Math.random() * 30 + 50}%)`,
    duration: Math.random() * 20 + 10
  }));

  return (
    <div className="cosmic-background">
      {nebulas.map(nebula => (
        <motion.div
          key={nebula.id}
          className="nebula"
          style={{
            left: `${nebula.x}%`,
            top: `${nebula.y}%`,
            width: nebula.size,
            height: nebula.size,
            background: `radial-gradient(circle, ${nebula.color}00 0%, ${nebula.color}20 40%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: nebula.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Shooting Stars */}
      {Array.from({ length: 5 }, (_, i) => (
        <motion.div
          key={`star-${i}`}
          className="shooting-star"
          animate={{
            x: ['0vw', '100vw'],
            y: ['0vh', '100vh'],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: Math.random() * 10,
            repeat: Infinity,
            repeatDelay: Math.random() * 15
          }}
        />
      ))}
    </div>
  );
};

export default CosmicBackground;