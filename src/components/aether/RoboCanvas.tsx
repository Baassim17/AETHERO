"use client";

import { useRef, useEffect, useCallback, forwardRef, useImperativeHandle, useState } from "react";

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
  const [isReady, setIsReady] = useState(false);

  const render = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    const img = imagesRef.current[index];
    if (!img) return;

    if (!img.complete) {
      img.onload = () => {
        if (index === lastFrameRef.current && isMountedRef.current) {
          render(index);
        }
      };
      return;
    }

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
  }, []);

  useImperativeHandle(ref, () => ({
    updateProgress: (progress: number) => {
      const frame = Math.max(0, Math.min(frameCount - 1, Math.round(progress * (frameCount - 1))));
      if (frame !== lastFrameRef.current) {
        lastFrameRef.current = frame;
        requestAnimationFrame(() => render(frame));
      }
    }
  }));

  useEffect(() => {
    isMountedRef.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    contextRef.current = context;

    const preloadImages = () => {
      if (!imagesRef.current[0]) {
        const firstImg = new window.Image();
        firstImg.src = currentFrame(1);
        firstImg.onload = () => {
          if (isMountedRef.current) {
            setIsReady(true);
            render(0);
          }
        };
        imagesRef.current[0] = firstImg;
      }

      const isMobile = window.innerWidth < 768;
      const step = isMobile ? 2 : 1; 
      let i = 0;

      const loadNextBatch = () => {
        if (!isMountedRef.current) return;
        let batchLoaded = 0;
        const maxBatch = isMobile ? 3 : 10;
        
        while (batchLoaded < maxBatch && i < frameCount) {
          if (!imagesRef.current[i]) {
            
            if (step > 1 && i !== 0 && i !== frameCount - 1 && i % step !== 0) {
              i++;
              continue;
            }
            const img = new window.Image();
            img.src = currentFrame(i + 1);
            imagesRef.current[i] = img;
            batchLoaded++;
          }
          i++;
        }
        
        if (i < frameCount) {
          setTimeout(loadNextBatch, isMobile ? 100 : 20);
        }
      };

      loadNextBatch();
    };

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          preloadImages();
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "400px" }
    );

    preloadObserver.observe(canvas);

    const handleResize = (entries: ResizeObserverEntry[]) => {
      if (!isMountedRef.current) return;
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          canvas.width = width;
          canvas.height = height;
          requestAnimationFrame(() => {
            if (isMountedRef.current) {
              render(lastFrameRef.current);
            }
          });
        }
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);
    
    
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
       canvas.width = rect.width;
       canvas.height = rect.height;
       render(0);
    }

    return () => {
      isMountedRef.current = false;
      resizeObserver.disconnect();
      preloadObserver.disconnect();
    };
  }, [render]);

  return (
    <div className="w-full h-full relative bg-black">
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
        style={{ display: 'block' }} 
      />
    </div>
  );
});

RoboCanvas.displayName = "RoboCanvas";

export default RoboCanvas;
