import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Torus, Text } from '@react-three/drei';

const FloatingIsland3D = ({ mousePosition }) => {
  const islandRef = useRef();
  const crystalsRef = useRef([]);

  useFrame((state) => {
    if (islandRef.current) {
      islandRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      islandRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
      
      // React to mouse movement
      islandRef.current.rotation.x = mousePosition.y * 0.3;
      islandRef.current.rotation.z = mousePosition.x * 0.3;
    }

    crystalsRef.current.forEach((crystal, i) => {
      if (crystal) {
        crystal.rotation.y = state.clock.elapsedTime * (0.5 + i * 0.1);
        crystal.position.y = Math.sin(state.clock.elapsedTime + i) * 0.5;
      }
    });
  });

  return (
    <group ref={islandRef}>
      {/* Main Island */}
      <Torus args={[3, 1, 16, 32]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#4fd1c5" emissive="#4fd1c5" emissiveIntensity={0.3} />
      </Torus>
      
      {/* Floating Crystals */}
      {Array.from({ length: 8 }, (_, i) => (
        <Sphere
          key={i}
          ref={ref => crystalsRef.current[i] = ref}
          args={[0.2, 16, 16]}
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 4,
            Math.sin(i) * 2,
            Math.sin((i / 8) * Math.PI * 2) * 4
          ]}
        >
          <meshStandardMaterial 
            color={`hsl(${i * 45}, 70%, 60%)`}
            emissive={`hsl(${i * 45}, 70%, 60%)`}
            emissiveIntensity={0.5}
          />
        </Sphere>
      ))}
    </group>
  );
};

const FloatingIsland = ({ mousePosition }) => {
  return (
    <section className="island-section">
      <motion.div 
        className="content"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <h1>
          {Array.from("Quantum Realm").map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, type: "spring" }}
            >
              {letter}
            </motion.span>
          ))}
        </h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Where reality bends and possibilities are infinite
        </motion.p>
      </motion.div>

      <div className="island-canvas">
        <Canvas>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} />
          <FloatingIsland3D mousePosition={mousePosition} />
        </Canvas>
      </div>
    </section>
  );
};

export default FloatingIsland;