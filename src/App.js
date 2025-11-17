import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import './App.css';
import FloatingIsland from './components/FloatingIsland';
import NeuralNetwork from './components/NeuralNetwork';
import MorphingShapes from './components/MorphingShapes';
import InteractiveParticles from './components/InteractiveParticles';
import CosmicBackground from './components/CosmicBackground';

function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const sections = [
    {
      title: "Quantum Realm",
      component: <FloatingIsland mousePosition={mousePosition} />
    },
    {
      title: "Neural Dreams",
      component: <NeuralNetwork />
    },
    {
      title: "Morphing Universe",
      component: <MorphingShapes />
    }
  ];

  return (
    <div className="App">
      <CosmicBackground />
      
      {/* Interactive Particles Background */}
      <div className="particles-container">
        <InteractiveParticles mousePosition={mousePosition} />
      </div>

      {/* Navigation */}
      <motion.nav 
        className="floating-nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {sections.map((section, index) => (
          <motion.button
            key={section.title}
            className={`nav-btn ${currentSection === index ? 'active' : ''}`}
            onClick={() => setCurrentSection(index)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {section.title}
          </motion.button>
        ))}
      </motion.nav>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentSection}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          {sections[currentSection].component}
        </motion.main>
      </AnimatePresence>

      {/* Floating 3D Scene */}
      <div className="three-scene">
        <Canvas>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Stars radius={100} depth={50} count={5000} factor={4} />
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>
    </div>
  );
}

export default App;