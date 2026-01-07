"use client";
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ChessGame from "@/components/chess-game";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 192;
const CDN_URL = "https://cdn.jsdelivr.net/gh/nt-77/doshah-assets/";
const FRAME_DIGITS = 3;

const getFrameUrl = (frame: number) => {
  return `${CDN_URL}frame_${String(frame).padStart(FRAME_DIGITS, "0")}.webp`;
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frameCount = TOTAL_FRAMES;
    const frames: HTMLImageElement[] = [];

    const preloadImages = () => {
      let loadedCount = 0;
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        frames.push(img);
        img.onload = () => {
          loadedCount++;
          const progress = (loadedCount / frameCount) * 100;
          setLoadingProgress(progress);
          if (progress >= 50 && !isLoaded) {
            setIsLoaded(true);
          }
        };
      }
    };

    preloadImages();

    const ctx = gsap.context(() => {
      if (!isLoaded) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext("2d");
      canvas.width = 1920;
      canvas.height = 1080;

      const render = () => {
        if (context && frames[sequence.frame]) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(frames[sequence.frame], 0, 0, canvas.width, canvas.height);
        }
      };

      const sequence = { frame: 0 };
      render();

      gsap.to(sequence, {
        frame: frameCount - 1,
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
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <div className="w-full h-screen bg-black flex flex-col justify-center items-center">
        <div className="w-1/2 max-w-md">
          <Progress value={loadingProgress} className="[&>div]:bg-primary" />
          <p className="text-center text-foreground mt-4">Loading Experience... {Math.round(loadingProgress)}%</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={mainRef} className="bg-background text-foreground">
       <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
        <h1 className="font-headline text-3xl text-foreground">DoShah</h1>
        <Button variant="outline" className="bg-transparent text-foreground border-foreground/50 hover:bg-foreground hover:text-background">Contact Us</Button>
      </header>

      <div className="animation-container h-screen w-screen relative">
        <canvas ref={canvasRef} className="h-full w-full object-contain" />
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
