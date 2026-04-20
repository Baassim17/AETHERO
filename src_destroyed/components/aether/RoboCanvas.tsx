"use client";

import { useRef, useEffect, forwardRef, useImperativeHandle } from "react";

const frameCount = 240;
const currentFrame = (index: number) => 
  `/images/robo-frames/ezgif-frame-${index.toString().padStart(3, "0")}.webp`;

export interface RoboCanvasHandle {
  updateProgress: (progress: number) => void;
}

const RoboCanvas = forwardRef<RoboCanvasHandle>((_props, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef<number>(0);
  const isMountedRef = useRef<boolean>(true);

  const render = (index: number) => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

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

  useImperativeHandle(ref, () => ({
    updateProgress: (progress: number) => {
      const frame = Math.round(progress * (frameCount - 1));
      if (frame !== lastFrameRef.current) {
        lastFrameRef.current = frame;
        requestAnimationFrame(() => render(frame));
      }
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    contextRef.current = context;

    const preloadImages = () => {
      const firstImg = new window.Image();
      firstImg.src = currentFrame(1);
      firstImg.onload = () => {
        if (isMountedRef.current) render(0);
      };
      imagesRef.current[0] = firstImg;

      const isMobile = window.innerWidth < 768;
      const step = isMobile ? 4 : 1; 

      let i = 1;
      const loadNextBatch = () => {
        if (!isMountedRef.current) return;
        let batchLoaded = 0;
        const maxBatch = isMobile ? 1 : 2;
        
        while (batchLoaded < maxBatch && i < frameCount) {
          if (step > 1 && i !== frameCount - 1 && i % step !== 0) {
            i++;
            continue;
          }
          const img = new window.Image();
          img.src = currentFrame(i + 1);
          imagesRef.current[i] = img;
          i++;
          batchLoaded++;
        }
        
        if (i < frameCount) {
          if ('requestIdleCallback' in window) {
            (window as any).requestIdleCallback(loadNextBatch, { timeout: 200 });
          } else {
            setTimeout(loadNextBatch, 50);
          }
        }
      };

      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(loadNextBatch, { timeout: 200 });
      } else {
        setTimeout(loadNextBatch, 50);
      }
    };

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          preloadImages();
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    preloadObserver.observe(canvas);
    render(0);

    const handleResize = (entries: ResizeObserverEntry[]) => {
      for (const entry of entries) {
        canvas.width = entry.contentRect.width;
        canvas.height = entry.contentRect.height;
      }
      requestAnimationFrame(() => render(Math.max(0, lastFrameRef.current)));
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);
    
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0) {
       canvas.width = rect.width;
       canvas.height = rect.height;
    }

    return () => {
      isMountedRef.current = false;
      resizeObserver.disconnect();
      preloadObserver.disconnect();
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full object-cover"
      style={{ display: 'block', backgroundColor: 'black' }} 
    />
  );
});

RoboCanvas.displayName = "RoboCanvas";

export default RoboCanvas;
