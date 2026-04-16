"use client";

import React, { useRef, useEffect, forwardRef, useImperativeHandle } from "react";

const frameCount = 240;
const currentFrame = (index: number) => 
  `/images/robo-frames/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

export interface RoboCanvasHandle {
  updateProgress: (progress: number) => void;
}

const RoboCanvas = forwardRef<RoboCanvasHandle>((_props, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef<number>(0);

  const render = (index: number) => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const currentW = canvas.clientWidth;
    const currentH = canvas.clientHeight;
    
    // Update canvas internal resolving dimensions only if layout shifts
    if (canvas.width !== currentW || canvas.height !== currentH) {
      canvas.width = currentW;
      canvas.height = currentH;
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    // Perfect 'object-cover' emulation with 10% overscan
    const baseRatio = Math.max(canvas.width / img.width, canvas.height / img.height);
    const zoomMultiplier = 1.10; 
    const ratio = baseRatio * zoomMultiplier;
    
    const cw = img.width * ratio;
    const ch = img.height * ratio;
    
    const cx = (canvas.width - cw) / 2;
    const cy = (canvas.height - ch) / 2;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, cx, cy, cw, ch);
  };

  // Expose the progress update method to the parent
  useImperativeHandle(ref, () => ({
    updateProgress: (progress: number) => {
      const frame = Math.round(progress * (frameCount - 1));
      if (frame !== lastFrameRef.current) {
        lastFrameRef.current = frame;
        render(frame);
      }
    }
  }));

  useEffect(() => {
    // 1. Preload 240 frames immediately into memory
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      imagesRef.current.push(img);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;
    contextRef.current = context;

    // Initial render
    const initialRender = () => {
      if (imagesRef.current[0].complete) {
        render(0);
      } else {
        imagesRef.current[0].onload = () => render(0);
      }
    };

    initialRender();

    const handleResize = () => {
      render(lastFrameRef.current);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full object-cover"
      style={{ display: 'block' }} 
    />
  );
});

RoboCanvas.displayName = "RoboCanvas";

export default RoboCanvas;
