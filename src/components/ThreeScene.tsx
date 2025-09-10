import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  className?: string;
}

const ThreeScene: React.FC<ThreeSceneProps> = ({ className }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{ animationId?: number }>({});

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'default'
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Create starfield
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 200;
      starPositions[i + 1] = (Math.random() - 0.5) * 200;
      starPositions[i + 2] = (Math.random() - 0.5) * 200;

      // Cosmic colors: purple, blue, cyan, white
      const colorChoice = Math.random();
      if (colorChoice < 0.3) {
        starColors[i] = 0.6; starColors[i + 1] = 0.2; starColors[i + 2] = 1.0; // Purple
      } else if (colorChoice < 0.6) {
        starColors[i] = 0.2; starColors[i + 1] = 0.6; starColors[i + 2] = 1.0; // Blue
      } else if (colorChoice < 0.8) {
        starColors[i] = 0.0; starColors[i + 1] = 1.0; starColors[i + 2] = 1.0; // Cyan
      } else {
        starColors[i] = 1.0; starColors[i + 1] = 1.0; starColors[i + 2] = 1.0; // White
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // Create falling meteors/particles
    const meteors: THREE.Mesh[] = [];
    for (let i = 0; i < 100; i++) {
      const geometry = new THREE.SphereGeometry(0.1, 8, 8);
      const material = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0x9d4edd : 0x00d4ff, // Purple or cyan
        transparent: true,
        opacity: 0.8,
      });
      const meteor = new THREE.Mesh(geometry, material);
      
      meteor.position.x = (Math.random() - 0.5) * 100;
      meteor.position.y = Math.random() * 50 + 25;
      meteor.position.z = (Math.random() - 0.5) * 100;
      
      meteors.push(meteor);
      scene.add(meteor);
    }

    // Create floating cosmic orbs
    const orbs: THREE.Mesh[] = [];
    for (let i = 0; i < 20; i++) {
      const geometry = new THREE.SphereGeometry(0.5, 16, 16);
      const material = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0x7209b7 : 0x480ca8, // Deep purple variations
        transparent: true,
        opacity: 0.3,
        wireframe: true,
      });
      const orb = new THREE.Mesh(geometry, material);
      
      orb.position.x = (Math.random() - 0.5) * 80;
      orb.position.y = (Math.random() - 0.5) * 40;
      orb.position.z = (Math.random() - 0.5) * 80;
      
      orbs.push(orb);
      scene.add(orb);
    }

    // Create nebula-like particles
    const nebulaGeometry = new THREE.BufferGeometry();
    const nebulaCount = 500;
    const nebulaPositions = new Float32Array(nebulaCount * 3);
    const nebulaColors = new Float32Array(nebulaCount * 3);

    for (let i = 0; i < nebulaCount * 3; i += 3) {
      nebulaPositions[i] = (Math.random() - 0.5) * 150;
      nebulaPositions[i + 1] = (Math.random() - 0.5) * 150;
      nebulaPositions[i + 2] = (Math.random() - 0.5) * 150;

      // Nebula colors: purple, magenta, blue
      const colorChoice = Math.random();
      if (colorChoice < 0.4) {
        nebulaColors[i] = 0.8; nebulaColors[i + 1] = 0.2; nebulaColors[i + 2] = 1.0; // Purple
      } else if (colorChoice < 0.7) {
        nebulaColors[i] = 1.0; nebulaColors[i + 1] = 0.0; nebulaColors[i + 2] = 0.8; // Magenta
      } else {
        nebulaColors[i] = 0.3; nebulaColors[i + 1] = 0.5; nebulaColors[i + 2] = 1.0; // Blue
      }
    }

    nebulaGeometry.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
    nebulaGeometry.setAttribute('color', new THREE.BufferAttribute(nebulaColors, 3));

    const nebulaMaterial = new THREE.PointsMaterial({
      size: 4,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });

    const nebula = new THREE.Points(nebulaGeometry, nebulaMaterial);
    scene.add(nebula);

    camera.position.set(0, 0, 30);

    // Animation loop
    const animate = (time: number) => {
      // Rotate starfield slowly
      stars.rotation.y += 0.0005;
      stars.rotation.x += 0.0002;

      // Animate falling meteors
      meteors.forEach((meteor, index) => {
        meteor.position.y -= 0.2;
        meteor.position.x += Math.sin(time * 0.001 + index) * 0.02;
        
        // Reset meteor position when it falls too low
        if (meteor.position.y < -30) {
          meteor.position.y = 30;
          meteor.position.x = (Math.random() - 0.5) * 100;
          meteor.position.z = (Math.random() - 0.5) * 100;
        }
      });

      // Animate floating orbs
      orbs.forEach((orb, index) => {
        orb.rotation.x += 0.01;
        orb.rotation.y += 0.005;
        orb.position.y += Math.sin(time * 0.001 + index * 2) * 0.02;
        orb.position.x += Math.cos(time * 0.0008 + index * 1.5) * 0.01;
      });

      // Animate nebula
      nebula.rotation.y += 0.0003;
      nebula.rotation.z += 0.0001;

      renderer.render(scene, camera);
      sceneRef.current.animationId = requestAnimationFrame(animate);
    };

    animate(0);

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return;
      
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (sceneRef.current.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId);
      }
      if (mountRef.current && renderer.domElement.parentNode) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} />;
};

export default ThreeScene;