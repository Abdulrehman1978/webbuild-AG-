"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let renderer: THREE.WebGLRenderer;
    let globeGroup: THREE.Group;
    let animationFrameId: number;

    try {
      // 1. Check WebGL support
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setUseFallback(true);
        return;
      }

      // 2. Initialize Three.js
      const width = containerRef.current.clientWidth || 500;
      const height = containerRef.current.clientHeight || 500;

      scene = new THREE.Scene();
      
      // Perspective Camera
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.z = 250;

      // Renderer with alpha transparency and antialiasing
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.appendChild(renderer.domElement);

      // Globe Group
      globeGroup = new THREE.Group();
      scene.add(globeGroup);

      // Create wireframe lines (latitude and longitude)
      const radius = 90;
      const goldColor = 0xC9A84C;
      const navyColor = 0x2B4A6F;

      // Add a faint solid inner sphere for depth blocking
      const innerSphereGeo = new THREE.SphereGeometry(radius - 0.5, 32, 32);
      const innerSphereMat = new THREE.MeshBasicMaterial({
        color: 0x0A1628,
        transparent: true,
        opacity: 0.85,
      });
      const innerMesh = new THREE.Mesh(innerSphereGeo, innerSphereMat);
      globeGroup.add(innerMesh);

      // Horizontal rings (Latitude)
      const latCount = 12;
      for (let i = 1; i < latCount; i++) {
        const phi = (Math.PI * i) / latCount;
        const ringRadius = radius * Math.sin(phi);
        const y = radius * Math.cos(phi);

        const points: THREE.Vector3[] = [];
        const segments = 64;
        for (let j = 0; j <= segments; j++) {
          const theta = (2 * Math.PI * j) / segments;
          points.push(new THREE.Vector3(ringRadius * Math.cos(theta), y, ringRadius * Math.sin(theta)));
        }

        const ringGeo = new THREE.BufferGeometry().setFromPoints(points);
        const ringMat = new THREE.LineBasicMaterial({
          color: i === Math.floor(latCount / 2) ? goldColor : navyColor,
          transparent: true,
          opacity: i === Math.floor(latCount / 2) ? 0.75 : 0.4,
          linewidth: 1
        });
        const line = new THREE.Line(ringGeo, ringMat);
        globeGroup.add(line);
      }

      // Vertical rings (Longitude)
      const lonCount = 12;
      for (let i = 0; i < lonCount; i++) {
        const theta = (Math.PI * i) / lonCount;
        const points: THREE.Vector3[] = [];
        const segments = 64;

        for (let j = 0; j <= segments; j++) {
          const phi = (2 * Math.PI * j) / segments;
          points.push(new THREE.Vector3(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
          ));
        }

        const ringGeo = new THREE.BufferGeometry().setFromPoints(points);
        const ringMat = new THREE.LineBasicMaterial({
          color: i === 0 ? goldColor : navyColor,
          transparent: true,
          opacity: i === 0 ? 0.75 : 0.4,
          linewidth: 1
        });
        const line = new THREE.Line(ringGeo, ringMat);
        globeGroup.add(line);
      }

      // Add small decorative coordinate dots
      const dotsCount = 40;
      const dotGeo = new THREE.SphereGeometry(1.2, 8, 8);
      const dotMat = new THREE.MeshBasicMaterial({ color: goldColor });

      for (let i = 0; i < dotsCount; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        
        const dotMesh = new THREE.Mesh(dotGeo, dotMat);
        dotMesh.position.set(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        );
        globeGroup.add(dotMesh);
      }

      // Mouse position tracker for subtle interactive parallax
      let targetX = 0;
      let targetY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        const halfWidth = window.innerWidth / 2;
        const halfHeight = window.innerHeight / 2;
        targetX = (e.clientX - halfWidth) / halfWidth * 0.15;
        targetY = (e.clientY - halfHeight) / halfHeight * 0.15;
      };

      window.addEventListener("mousemove", handleMouseMove);

      // Render Loop
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        // Constant slow rotation
        globeGroup.rotation.y += 0.0015;
        globeGroup.rotation.x += 0.0005;

        // Apply mouse inertia smoothing
        globeGroup.rotation.y += (targetX - globeGroup.rotation.y) * 0.05;
        globeGroup.rotation.x += (targetY - globeGroup.rotation.x) * 0.05;

        renderer.render(scene, camera);
      };

      animate();

      // Handle Resize
      const handleResize = () => {
        if (!containerRef.current || !renderer || !camera) return;
        const newWidth = containerRef.current.clientWidth;
        const newHeight = containerRef.current.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      };

      window.addEventListener("resize", handleResize);

      // Cleanups
      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("mousemove", handleMouseMove);
        if (containerRef.current && renderer.domElement) {
          containerRef.current.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    } catch (err) {
      console.warn("WebGL initialization failed, falling back to SVG: ", err);
      setUseFallback(true);
    }
  }, [useFallback]);

  if (useFallback) {
    return (
      <div className="w-full h-full flex items-center justify-center min-h-[300px] md:min-h-[450px]">
        {/* Gold wireframe circular animated SVG */}
        <svg
          viewBox="0 0 100 100"
          className="w-4/5 h-4/5 max-w-[400px] opacity-80"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0A1628" stopOpacity="0" />
            </radialGradient>
          </defs>
          
          {/* Inner Glow */}
          <circle cx="50" cy="50" r="45" fill="url(#goldGlow)" />
          
          {/* Outer Border */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#2B4A6F"
            strokeWidth="0.5"
            strokeDasharray="4, 2"
          />

          {/* Latitude Lines */}
          <ellipse cx="50" cy="50" rx="44" ry="15" fill="none" stroke="#2B4A6F" strokeWidth="0.3" />
          <ellipse cx="50" cy="50" rx="44" ry="30" fill="none" stroke="#2B4A6F" strokeWidth="0.3" />
          
          {/* Equator (Gold highlight) */}
          <ellipse
            cx="50"
            cy="50"
            rx="44"
            ry="0.5"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="0.6"
            className="animate-[pulse_4s_infinite]"
          />

          {/* Longitude Lines */}
          <ellipse cx="50" cy="50" rx="15" ry="44" fill="none" stroke="#2B4A6F" strokeWidth="0.3" />
          <ellipse cx="50" cy="50" rx="30" ry="44" fill="none" stroke="#2B4A6F" strokeWidth="0.3" />
          
          {/* Prime Meridian (Gold highlight) */}
          <ellipse
            cx="50"
            cy="50"
            rx="0.5"
            ry="44"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="0.6"
          />

          {/* Orbiting Gold node points */}
          <g className="animate-[spin_40s_linear_infinite] origin-center">
            <circle cx="20" cy="30" r="1" fill="#C9A84C" />
            <circle cx="80" cy="70" r="1.2" fill="#C9A84C" />
            <circle cx="50" cy="6" r="0.8" fill="#C9A84C" />
            <circle cx="50" cy="94" r="1" fill="#C9A84C" />
          </g>
          <g className="animate-[spin_60s_linear_infinite] origin-center [animation-direction:reverse]">
            <circle cx="15" cy="50" r="1.5" fill="#C9A84C" />
            <circle cx="85" cy="50" r="1" fill="#C9A84C" />
            <circle cx="35" cy="80" r="0.8" fill="#C9A84C" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[300px] md:min-h-[450px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
    />
  );
}
