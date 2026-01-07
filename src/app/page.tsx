"use client";
import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ChessGame from "@/components/chess-game";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 192;
const CDN_URL = "https://cdn.jsdelivr.net/gh/nt-77/doshah-assets@main/";
const FRAME_DIGITS = 3;
const PRELOAD_THRESHOLD = 10; // Load 10 frames before showing the site
const LOAD_TIMEOUT_MS = 3000; // 3 seconds

const getFrameUrl = (frame: number) => {
  const fileName = `frame_${String(frame).padStart(FRAME_DIGITS, "0")}_delay-0.042s.webp`;
  return `${CDN_URL}${fileName}?v=1`;
};

const sectionsContent = [
    {
      title: "The Opening Move",
      subtitle: "Every victory begins with a single, decisive action.",
      text: "At DoShah, we see the digital landscape as a grand chessboard. Your business is the King, and every move matters. Our purpose is to guide you through the complex game of technology, ensuring every step is strategic, powerful, and leads to dominance.",
    },
    {
      title: "Developing the Position",
      subtitle: "We build formidable structures that stand the test of time.",
      text: "A strong opening is nothing without a solid mid-game. We develop robust digital infrastructure, from bespoke software to scalable cloud solutions, positioning your brand for sustained growth and resilience against market pressures.",
    },
    {
      title: "Controlling the Center",
      subtitle: "Dominate your market by capturing its core.",
      text: "We identify the critical center of your industry and deploy targeted strategies to establish your authority. Through data-driven insights and cutting-edge marketing, we ensure your voice is the one that commands attention.",
    },
    {
      title: "The Art of the Exchange",
      subtitle: "Knowing when to trade, when to hold, and when to strike.",
      text: "The market is dynamic. We help you navigate competitive exchanges, turning potential threats into opportunities. Our agile approach ensures you sacrifice nothing of value, and gain a strategic advantage with every interaction.",
    },
    {
      title: "Forks, Pins, and Skewers",
      subtitle: "Deploying advanced tactics to outmaneuver the competition.",
      text: "Our team of expert strategists and engineers are masters of digital tactics. We implement sophisticated solutions that lock down your assets, pressure competitors, and create pathways to victory that others don't see.",
    },
    {
      title: "The Endgame",
      subtitle: "Converting advantage into a decisive win.",
      text: "As the board simplifies, precision is everything. We refine your digital presence, optimize every conversion path, and ensure your final push to market leadership is flawless. No stalemates, only checkmates.",
    },
    {
      title: "A New Reign Begins",
      subtitle: "The fall of one king is the rise of another.",
      text: "The old ways are over. Your competitors' pieces are scattered. With DoShah as your strategic partner, you don't just win the game—you change it. A new era of leadership is here.",
    },
];

export default function Home() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadingError, setLoadingError] = useState<string | null>(null);
  const [fallback, setFallback] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    canvas.width = 1920;
    canvas.height = 1080;

    const frameCount = TOTAL_FRAMES;
    let loadedCount = 0;
    let failedCount = 0;
    let firstFrameDrawn = false;
    let lastSuccessfulFrame: HTMLImageElement | null = null;

    const cleanupTimeout = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    timeoutRef.current = setTimeout(() => {
      if (!isLoaded) {
        console.log("Loading timed out. Activating fallback.");
        setLoadingError("Loading timed out. Displaying fallback content.");
        setFallback(true);
        setIsLoaded(true);
      }
    }, LOAD_TIMEOUT_MS);

    const preloadImages = () => {
      for (let i = 0; i < frameCount; i++) {
        const url = getFrameUrl(i);
        const img = new Image();
        img.crossOrigin = 'anonymous';

        if (i === 0) {
            console.log('Attempting to load first frame:', url);
        }

        img.src = url;
        
        img.onload = () => {
          framesRef.current[i] = img;
          lastSuccessfulFrame = img;
          loadedCount++;
          
          if (loadedCount === 1) { // First successful load
              setLoadingError(null);
              if (context && !firstFrameDrawn) {
                  context.drawImage(img, 0, 0, canvas.width, canvas.height);
                  firstFrameDrawn = true;
              }
          }

          const progress = ((loadedCount + failedCount) / frameCount) * 100;
          setLoadingProgress(progress);

          if (loadedCount >= PRELOAD_THRESHOLD && !isLoaded) {
            cleanupTimeout();
            setIsLoaded(true);
          }
           if (loadedCount + failedCount === frameCount && !isLoaded) {
            cleanupTimeout();
            setIsLoaded(true);
           }
        };

        img.onerror = () => {
          console.error(`Failed to load frame ${i}`);
          // Use the last successful frame as a fallback
          if (lastSuccessfulFrame) {
            framesRef.current[i] = lastSuccessfulFrame;
          }
          failedCount++;
          const progress = ((loadedCount + failedCount) / frameCount) * 100;
          setLoadingProgress(progress);

          if (i === 0) { // If first frame fails, go to fallback immediately
            if (isLoaded) return;
            cleanupTimeout();
            setLoadingError("Critical asset (frame 0) failed to load. A 404 or CORS error may have occurred.");
            setFallback(true);
            setIsLoaded(true);
            return;
          }

          if(failedCount === frameCount && !isLoaded){
             if (isLoaded) return;
             cleanupTimeout();
             setLoadingError("Error loading all animation assets. A 404 or CORS error may have occurred. Displaying fallback.");
             setFallback(true);
             setIsLoaded(true);
          } else if (loadedCount + failedCount === frameCount && !isLoaded) {
             cleanupTimeout();
             setIsLoaded(true);
          }
        };
      }
    };

    preloadImages();
    
    return () => cleanupTimeout();
  }, [isMounted]);

  useEffect(() => {
    if (!isLoaded || fallback || !isMounted) return;

    const ctx = gsap.context(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");

      const sequence = { frame: 0 };
      
      function render() {
        const currentFrameImage = framesRef.current[sequence.frame];
        if (context && currentFrameImage && currentFrameImage.complete) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(currentFrameImage, 0, 0, canvas.width, canvas.height);
        }
      }

      gsap.to(sequence, {
        frame: TOTAL_FRAMES - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          pin: ".animation-container",
          pinSpacing: true,
        },
        onUpdate: render,
      });

    }, mainRef);

    return () => ctx.revert();
  }, [isLoaded, fallback, isMounted]);

  if (!isMounted) {
    return null;
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-screen bg-black flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md">
          <Progress value={loadingProgress} className="[&>div]:bg-primary" />
          <p className="text-center text-foreground mt-4">Loading Experience... {Math.round(loadingProgress)}%</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={mainRef} className="bg-background text-foreground" suppressHydrationWarning>
      {isMounted && loadingError && createPortal(
        <div key="error-overlay" className="fixed top-20 left-1/2 -translate-x-1/2 w-auto max-w-lg z-50 bg-destructive text-destructive-foreground p-4 rounded-md shadow-lg">
          <h3 className="font-bold">Asset Load Error</h3>
          <p>{loadingError}</p>
        </div>,
        document.body
      )}

      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
        <h1 className="font-headline text-3xl text-foreground">DoShah</h1>
        <Button variant="outline" className="bg-transparent text-foreground border-foreground/50 hover:bg-foreground hover:text-background">Contact Us</Button>
      </header>

      <div className="animation-container h-screen w-screen relative">
        {fallback ? (
          <div className="w-full h-full flex items-center justify-center bg-black">
              <svg width="200" height="200" viewBox="0 0 100 100" fill="#941100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0C32.1 0 17.5 14.6 17.5 32.5C17.5 40.7 21.1 48.1 27 53.8L12.5 95H87.5L73 53.8C78.9 48.1 82.5 40.7 82.5 32.5C82.5 14.6 67.9 0 50 0ZM50 7.5C54.1 7.5 57.5 10.9 57.5 15C57.5 19.1 54.1 22.5 50 22.5C45.9 22.5 42.5 19.1 42.5 15C42.5 10.9 45.9 7.5 50 7.5ZM25 32.5C25 18.4 36.2 7.5 50 7.5V57.5C36.2 57.5 25 46.6 25 32.5ZM75 32.5C75 46.6 63.8 57.5 50 57.5V7.5C63.8 7.5 75 18.4 75 32.5Z" />
              </svg>
          </div>
        ) : (
          <canvas ref={canvasRef} className="h-full w-full object-contain" />
        )}
      </div>

      <div className="relative">
        {sectionsContent.map((section, index) => (
          <section
            key={index}
            className="min-h-screen flex items-center justify-start p-8 md:p-16 w-full md:w-1/2"
          >
            <div className="max-w-xl text-left">
              <h2 className="font-headline text-5xl md:text-7xl text-primary mb-4">
                {section.title}
              </h2>
              <h3 className="text-xl md:text-2xl text-foreground/80 mb-6 font-body italic">
                {section.subtitle}
              </h3>
              <p className="text-lg text-foreground/60 font-body leading-relaxed">
                {section.text}
              </p>
            </div>
          </section>
        ))}

        <section
          className="min-h-screen flex flex-col items-center justify-center gap-12 p-8 relative overflow-hidden"
        >
          <div className="text-center relative">
            <h2 className="font-headline text-5xl md:text-7xl text-primary mb-2">
              Strategic Masters at Your Service.
            </h2>
            <p className="text-lg text-foreground/60 mb-8">
               Challenge the Kings.
            </p>
          </div>

          <div className="relative">
            <ChessGame />
          </div>
        </section>
      </div>
    </div>
  );
}
