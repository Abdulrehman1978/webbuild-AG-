"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FileSpreadsheet, ShieldAlert, Award, Compass, BarChart3, Briefcase } from "lucide-react";

export default function DocumentStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside the parent container context
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const cards = [
    { title: "GST Services", icon: FileSpreadsheet, bg: "bg-slate", border: "border-gold", delay: 0.1 },
    { title: "Income Tax", icon: ShieldAlert, bg: "bg-navy", border: "border-silver", delay: 0.2 },
    { title: "Accounting", icon: Award, bg: "bg-slate", border: "border-gold/60", delay: 0.3 },
    { title: "Startup Advisory", icon: Compass, bg: "bg-navy", border: "border-silver/60", delay: 0.4 },
    { title: "Export Consulting", icon: BarChart3, bg: "bg-slate", border: "border-gold/30", delay: 0.5 },
    { title: "Finance & Loans", icon: Briefcase, bg: "bg-navy", border: "border-silver/30", delay: 0.6 },
  ];

  // Map scroll progress to card rotations (fanning effect)
  const rotation1 = useTransform(scrollYProgress, [0.1, 0.5], [0, -20]);
  const rotation2 = useTransform(scrollYProgress, [0.1, 0.5], [0, -10]);
  const rotation3 = useTransform(scrollYProgress, [0.1, 0.5], [0, 0]);
  const rotation4 = useTransform(scrollYProgress, [0.1, 0.5], [0, 10]);
  const rotation5 = useTransform(scrollYProgress, [0.1, 0.5], [0, 20]);
  const rotation6 = useTransform(scrollYProgress, [0.1, 0.5], [0, 30]);

  const yOffset1 = useTransform(scrollYProgress, [0.1, 0.5], [0, -50]);
  const yOffset2 = useTransform(scrollYProgress, [0.1, 0.5], [0, -30]);
  const yOffset3 = useTransform(scrollYProgress, [0.1, 0.5], [0, -10]);
  const yOffset4 = useTransform(scrollYProgress, [0.1, 0.5], [0, 10]);
  const yOffset5 = useTransform(scrollYProgress, [0.1, 0.5], [0, 30]);
  const yOffset6 = useTransform(scrollYProgress, [0.1, 0.5], [0, 50]);

  const rotArray = [rotation1, rotation2, rotation3, rotation4, rotation5, rotation6];
  const yArray = [yOffset1, yOffset2, yOffset3, yOffset4, yOffset5, yOffset6];

  return (
    <div
      ref={containerRef}
      className="w-full relative h-[450px] flex items-center justify-center overflow-hidden py-10"
      style={{ perspective: "1000px" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1E2D45,transparent_60%)] opacity-35" />
      
      {/* 3D Stack Frame */}
      <div className="relative w-64 h-80 flex items-center justify-center">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          
          return (
            <motion.div
              key={card.title}
              className={`absolute w-56 h-72 rounded-2xl border ${card.border} ${card.bg} shadow-2xl p-5 flex flex-col justify-between cursor-pointer`}
              style={{
                transformStyle: "preserve-3d",
                rotateZ: rotArray[idx],
                y: yArray[idx],
                zIndex: idx + 10,
              }}
              whileHover={{
                scale: 1.08,
                rotateY: 10,
                boxShadow: "0px 15px 30px rgba(201, 168, 76, 0.25)",
                transition: { duration: 0.2 }
              }}
            >
              {/* Card top banner tab */}
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-silver/40">
                  0{idx + 1}
                </span>
              </div>

              {/* Title & Folder line */}
              <div>
                <h4 className="font-serif-brand text-lg font-bold text-white mb-1 leading-tight">
                  {card.title}
                </h4>
                <div className="w-8 h-0.5 bg-gold rounded-full" />
              </div>

              {/* Document details mockup lines */}
              <div className="flex flex-col gap-2 opacity-30 mt-4">
                <div className="h-2 w-full bg-silver rounded" />
                <div className="h-2 w-4/5 bg-silver rounded" />
                <div className="h-2 w-3/5 bg-silver rounded" />
              </div>

              {/* Verified client seal watermark */}
              <div className="mt-auto flex justify-between items-center text-[10px] text-gold/80 font-bold uppercase tracking-wider">
                <span>TAXZONE APP</span>
                <span>EST. 2003</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
