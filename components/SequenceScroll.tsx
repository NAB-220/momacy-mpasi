"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const FRAME_COUNT = 240;

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/sequence/momacy-frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        // If first frame loaded, draw it
        if (i === 1) {
          drawFrame(img);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const drawFrame = (image: HTMLImageElement) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use cover fit logic for canvas
    const { width, height } = canvas;
    const imgRatio = image.width / image.height;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
  };

  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const currentFrameIndex = Math.min(
        FRAME_COUNT - 1, 
        Math.max(0, Math.floor(frameIndex.get()) - 1)
      );
      
      if (images[currentFrameIndex]) {
        drawFrame(images[currentFrameIndex]);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  // Motion value change listener
  useEffect(() => {
    const unsubscribe = frameIndex.on("change", (latest) => {
      const index = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(latest) - 1)
      );
      if (images[index]) {
        requestAnimationFrame(() => drawFrame(images[index]));
      }
    });

    return () => unsubscribe();
  }, [frameIndex, images]);

  // Text Opacity Transforms
  // 0% Scroll
  const opacity0 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y0 = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // 30% Scroll
  const opacity30 = useTransform(scrollYProgress, [0.15, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  const x30 = useTransform(scrollYProgress, [0.15, 0.25, 0.45, 0.55], [-50, 0, 0, -50]);

  // 60% Scroll
  const opacity60 = useTransform(scrollYProgress, [0.45, 0.55, 0.75, 0.85], [0, 1, 1, 0]);
  const x60 = useTransform(scrollYProgress, [0.45, 0.55, 0.75, 0.85], [50, 0, 0, 50]);

  // 90% Scroll
  const opacity90 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
  const y90 = useTransform(scrollYProgress, [0.8, 0.9], [50, 0]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-brand-cream">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlays */}
        <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none p-6">
          
          {/* 0% Scroll */}
          <motion.div 
            style={{ opacity: opacity0, y: y0 }}
            className="absolute flex flex-col items-center text-center max-w-2xl w-[90%] md:w-auto"
          >
            <p className="text-xl md:text-2xl font-medium text-slate-700 max-w-lg bg-white/40 backdrop-blur-sm px-4 md:px-6 py-3 rounded-full shadow-sm">
              Solusi MPASI sehat dan praktis. Si kecil lahap, Bunda tenang!.
            </p>
          </motion.div>

          {/* 30% Scroll */}
          <motion.div 
            style={{ opacity: opacity30, x: x30 }}
            className="absolute left-[5%] md:left-[15%] max-w-[90%] md:max-w-md text-left"
          >
            <h2 className="font-baloo text-4xl md:text-6xl font-bold text-slate-800 leading-tight mb-4 drop-shadow-lg">
              Setiap suap,<br/>dibuat dari <span className="text-brand-teal">bahan segar</span> pilihan.
            </h2>
          </motion.div>

          {/* 60% Scroll */}
          <motion.div 
            style={{ opacity: opacity60, x: x60 }}
            className="absolute right-[5%] md:right-[15%] max-w-[90%] md:max-w-md text-right"
          >
            <h2 className="font-baloo text-4xl md:text-6xl font-bold text-slate-800 leading-tight mb-4 drop-shadow-lg">
              Tanpa pengawet.<br/>Tanpa micin.<br/><span className="text-brand-blue">Cuma nutrisi terbaik</span> buat si kecil.
            </h2>
          </motion.div>

          {/* 90% Scroll */}
          <motion.div 
            style={{ opacity: opacity90, y: y90 }}
            className="absolute flex flex-col items-center text-center max-w-3xl pointer-events-auto w-[90%] md:w-auto"
          >
            <h2 className="font-baloo text-3xl sm:text-4xl md:text-6xl font-bold text-slate-800 mb-8 drop-shadow-lg">
              Yuk siapkan MPASI terbaik untuk tumbuh kembang si kecil.
            </h2>
            <a 
              href="https://wa.me/6288216646445" 
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center justify-center px-6 md:px-10 py-4 md:py-5 font-bold text-white transition-transform duration-300 transform hover:scale-105 active:scale-95 bg-brand-coral rounded-full shadow-xl hover:shadow-brand-coral/50 w-full sm:w-auto"
            >
              <span className="absolute inset-0 rounded-full bg-brand-coral opacity-0 group-hover:opacity-20 animate-ping"></span>
              <span className="relative text-lg md:text-xl font-baloo tracking-wide">Pesan via WhatsApp</span>
            </a>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
