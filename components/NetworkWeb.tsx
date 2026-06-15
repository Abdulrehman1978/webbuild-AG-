"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Node {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  color: string;
  category: string;
  name: string;
}

export default function NetworkWeb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [canvasError, setCanvasError] = useState(false);

  const categories = ["All", "GST", "Income Tax", "Corporate", "Society"];

  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setCanvasError(true);
      return;
    }

    let animationId: number;
    let width = canvas.width = canvas.parentElement?.clientWidth || 500;
    let height = canvas.height = canvas.parentElement?.clientHeight || 400;

    const nodes: Node[] = [];
    const nodeCount = 50;

    const catMap = ["GST", "Income Tax", "Corporate", "Society"];
    const colors = {
      GST: "#C9A84C", // gold
      "Income Tax": "#B0B8C4", // silver
      Corporate: "#2B4A6F", // blue
      Society: "#E8EDF4", // off-white
    };

    // Populate initial 3D positions
    for (let i = 0; i < nodeCount; i++) {
      const category = catMap[i % catMap.length];
      nodes.push({
        x: (Math.random() - 0.5) * 350,
        y: (Math.random() - 0.5) * 300,
        z: (Math.random() - 0.5) * 350,
        baseRadius: Math.random() * 3 + 2,
        color: colors[category as keyof typeof colors],
        category,
        name: `Client #${i + 1}`,
      });
    }

    // Auto rotate configuration
    let angleY = 0.002;
    let angleX = 0.001;

    let mouseX = 0;
    let mouseY = 0;
    let hoverNode: Node | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left - width / 2;
      mouseY = e.clientY - rect.top - height / 2;
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    // Resize listener
    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    const fov = 300; // Camera perspective distance

    // Projection calculation
    const project = (node: Node) => {
      // 3D coordinates mapped onto 2D viewport
      const scale = fov / (fov + node.z);
      const projX = node.x * scale + width / 2;
      const projY = node.y * scale + height / 2;
      const projR = node.baseRadius * scale;
      return { x: projX, y: projY, r: projR, visible: node.z > -fov };
    };

    // Main Draw loop
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Rotate nodes in 3D coordinate space
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      nodes.forEach((node) => {
        // Rotate around Y axis
        let x1 = node.x * cosY - node.z * sinY;
        let z1 = node.z * cosY + node.x * sinY;

        // Rotate around X axis
        let y2 = node.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + node.y * sinX;

        node.x = x1;
        node.y = y2;
        node.z = z2;
      });

      // Sort nodes back-to-front for proper visual drawing layer order
      nodes.sort((a, b) => b.z - a.z);

      // Find closest node to mouse for highlights
      hoverNode = null;
      let minDistance = 20;

      const projected = nodes.map((node) => {
        const proj = project(node);
        
        // Match mouse coordinates to projected coords to detect hover
        if (proj.visible) {
          const dx = proj.x - (mouseX + width / 2);
          const dy = proj.y - (mouseY + height / 2);
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < minDistance) {
            minDistance = dist;
            hoverNode = node;
          }
        }
        return { node, proj };
      });

      // Draw Connections (lines)
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];

          if (!p1.proj.visible || !p2.proj.visible) continue;

          // Connect node if categories match, or if they are close enough
          const dx = p1.node.x - p2.node.x;
          const dy = p1.node.y - p2.node.y;
          const dz = p1.node.z - p2.node.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 110) {
            let opacity = (1 - dist / 110) * 0.25;
            let active = false;

            // Highlight connections related to selected filter
            if (activeCategory !== "All") {
              if (p1.node.category === activeCategory && p2.node.category === activeCategory) {
                opacity *= 2.5;
                active = true;
              } else {
                opacity *= 0.15;
              }
            }

            // Highlight connections related to hover node
            if (hoverNode && (p1.node === hoverNode || p2.node === hoverNode)) {
              opacity = 0.8;
              active = true;
            }

            ctx.beginPath();
            ctx.moveTo(p1.proj.x, p1.proj.y);
            ctx.lineTo(p2.proj.x, p2.proj.y);
            ctx.strokeStyle = active ? "#C9A84C" : "#2B4A6F";
            ctx.lineWidth = active ? 0.8 : 0.3;
            ctx.stroke();
          }
        }
      }

      // Draw Nodes (circles)
      projected.forEach(({ node, proj }) => {
        if (!proj.visible) return;

        let alpha = 0.55;
        let isHighlighted = false;

        if (activeCategory !== "All") {
          if (node.category === activeCategory) {
            alpha = 1.0;
            isHighlighted = true;
          } else {
            alpha = 0.15;
          }
        }

        if (hoverNode && node === hoverNode) {
          alpha = 1.0;
          isHighlighted = true;
        }

        ctx.beginPath();
        ctx.arc(proj.x, proj.y, proj.r * (isHighlighted ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = isHighlighted ? 12 : 0;
        ctx.shadowColor = "#C9A84C";
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow

        // Label for hovered node
        if (hoverNode && node === hoverNode) {
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "10px Inter";
          ctx.fillText(`${node.category} Client`, proj.x + 8, proj.y + 3);
        }
      });

      animationId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [activeCategory, canvasError]);

  if (canvasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center min-h-[350px]">
        {/* SVG Network Map Fallback */}
        <svg
          viewBox="0 0 100 80"
          className="w-4/5 h-4/5 max-w-[400px] opacity-75"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Static connected network graphic */}
          <path
            d="M20,40 L40,20 L60,30 L80,20 L70,55 L50,45 L35,65 Z M40,20 L50,45 M20,40 L60,30 M60,30 L35,65 M70,55 L80,20"
            fill="none"
            stroke="#2B4A6F"
            strokeWidth="0.5"
          />
          <path d="M40,20 L80,20 M35,65 L70,55" fill="none" stroke="#C9A84C" strokeWidth="0.5" strokeOpacity="0.5" />
          
          {/* Nodes */}
          <circle cx="20" cy="40" r="2.5" fill="#C9A84C" />
          <circle cx="40" cy="20" r="3" fill="#B0B8C4" />
          <circle cx="60" cy="30" r="2.5" fill="#2B4A6F" />
          <circle cx="80" cy="20" r="3.5" fill="#E8EDF4" />
          <circle cx="70" cy="55" r="2.5" fill="#C9A84C" />
          <circle cx="50" cy="45" r="2" fill="#B0B8C4" />
          <circle cx="35" cy="65" r="3" fill="#2B4A6F" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col justify-between items-center min-h-[380px] p-4 bg-slate/20 rounded-2xl border border-gold/10 backdrop-blur-sm">
      {/* Interactive Category Selector bar */}
      <div className="flex flex-wrap gap-2 justify-center z-10 w-full mb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-300 font-medium ${
              activeCategory === cat
                ? "bg-gold border-gold text-navy shadow-md shadow-gold/20"
                : "border-slate text-silver hover:border-gold hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="w-full flex-grow relative overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full max-h-[300px]" />
      </div>

      <div className="text-[10px] text-silver/60 text-center select-none">
        Simulated network map of relationships. Hover on lines to inspect.
      </div>
    </div>
  );
}
