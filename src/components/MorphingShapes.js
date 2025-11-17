import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion'; // Added missing import

const MorphingShapes = () => {
  const svgRef = useRef();

  useEffect(() => {
    const paths = [
      "M100,100 C150,50 250,50 300,100 C350,150 350,250 300,300 C250,350 150,350 100,300 C50,250 50,150 100,100",
      "M100,100 C200,0 300,0 400,100 C500,200 500,300 400,400 C300,500 200,500 100,400 C0,300 0,200 100,100",
      "M100,200 C150,100 250,100 300,200 C300,300 300,400 200,400 C100,400 100,300 100,200",
      "M200,100 C300,150 300,250 200,300 C100,250 100,150 200,100"
    ];

    let currentPath = 0;
    const pathElement = svgRef.current.querySelector('path');

    const morph = () => {
      pathElement.style.transition = 'all 2s ease-in-out';
      pathElement.setAttribute('d', paths[currentPath]);
      currentPath = (currentPath + 1) % paths.length;
    };

    const interval = setInterval(morph, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="morphing-section">
      <motion.div
        className="content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h2>Morphing Universe</h2>
        <p>Where shapes dance and transform endlessly</p>
      </motion.div>

      <svg
        ref={svgRef}
        width="400"
        height="400"
        viewBox="0 0 500 500"
        style={{ position: 'absolute', opacity: 0.7 }}
      >
        <path
          fill="url(#gradient)"
          stroke="#4fd1c5"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4fd1c5" />
            <stop offset="50%" stopColor="#9f7aea" />
            <stop offset="100%" stopColor="#f687b3" />
          </linearGradient>
        </defs>
      </svg>
    </section>
  );
};

export default MorphingShapes;