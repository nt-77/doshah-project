"use client";
import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ChessGame from "@/components/chess-game";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 192;
const CDN_URL = "https://cdn.jsdelivr.net/gh/nt-77/doshah-assets@main/";
const FRAME_DIGITS = 3;

const getFrameUrl = (frame: number, suffix: string) => {
  const paddedFrame = String(frame).padStart(FRAME_DIGITS, "0");
  if (suffix === 'none') {
    return `${CDN_URL}frame_${paddedFrame}.webp?v=1`;
  }
  return `${CDN_URL}frame_${paddedFrame}_delay-${suffix}.webp?v=1`;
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
  const [loadingError, setLoadingError] = useState<string | null>(null);
  const [fallback, setFallback] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;
    canvas.width = 1920;
    canvas.height = 1080;

    const loadImage = (url: string): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load ${url}`));
        img.src = url;
      });
    };

    const preloadImages = async () => {
        const suffixesToTry = ['0.042s', '0.041s', 'none'];
        let loadedCount = 0;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            let success = false;
            for (const suffix of suffixesToTry) {
                const url = getFrameUrl(i, suffix);
                if (i === 0 && suffix === '0.042s') {
                    console.log('Attempting to load first frame:', url);
                }
                try {
                    const img = await loadImage(url);
                    framesRef.current[i] = img;
                    if (i === 0) {
                        context.drawImage(img, 0, 0, canvas.width, canvas.height);
                    }
                    success = true;
                    break; 
                } catch (error) {
                    // console.error(error);
                }
            }
            if (success) {
                loadedCount++;
            }
        }
        console.log(`Successfully loaded ${loadedCount}/${TOTAL_FRAMES} frames.`);
        if (loadedCount === 0) {
            setLoadingError("Critical asset loading failed. A 404 or CORS error may have occurred.");
            setFallback(true);
        } else if (loadedCount < TOTAL_FRAMES) {
             // Handle partial load if necessary, but we are displaying the animation anyway.
             for(let i=0; i < TOTAL_FRAMES; i++) {
                if(!framesRef.current[i] && i > 0) {
                    framesRef.current[i] = framesRef.current[i-1];
                }
            }
        }
        setIsLoading(false);
    };

    preloadImages();

  }, [isMounted]);

  useEffect(() => {
    if (!isMounted || fallback || isLoading) return;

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
  }, [isMounted, fallback, isLoading]);

  if (!isMounted) {
    return null;
  }
  
  if (isLoading) {
    // You can return a loading spinner or a blank screen here
    // For now, we return null to show content immediately as requested previously
    return null;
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
