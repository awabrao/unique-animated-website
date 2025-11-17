import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion'; // Added missing import

const NeuralNetwork = () => {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const nodes = Array.from({ length: 50 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: Math.random() * 3 + 1,
      connections: []
    }));

    // Create connections
    nodes.forEach((node, i) => {
      node.connections = nodes
        .filter((_, j) => j !== i && Math.random() > 0.7)
        .map((target, j) => ({ target, strength: Math.random() }));
    });

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 30, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nodes.forEach(node => {
        // Update position
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off walls
        if (node.x <= 0 || node.x >= canvas.width) node.vx *= -1;
        if (node.y <= 0 || node.y >= canvas.height) node.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${(node.x / canvas.width) * 360}, 70%, 60%)`;
        ctx.fill();

        // Draw connections
        node.connections.forEach(connection => {
          const distance = Math.sqrt(
            Math.pow(node.x - connection.target.x, 2) + 
            Math.pow(node.y - connection.target.y, 2)
          );

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(connection.target.x, connection.target.y);
            ctx.strokeStyle = `hsla(${(node.x / canvas.width) * 360}, 70%, 60%, ${0.3 * (1 - distance / 150)})`;
            ctx.lineWidth = connection.strength;
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section className="neural-section">
      <motion.div 
        className="neural-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h2>Neural Dreams</h2>
        <p>Watch as digital thoughts connect and evolve</p>
      </motion.div>
      <canvas 
        ref={canvasRef} 
        className="neural-canvas"
      />
    </section>
  );
};

export default NeuralNetwork;