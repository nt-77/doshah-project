"use client";
import React, { useState, useEffect, useRef } from "react";
import ChessGame from "@/components/chess-game";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 192;
const CDN_URL = "https://raw.githubusercontent.com/nt-77/doshah-assets/main/";

const sectionsContent = [
    { title: "The Opening Move", subtitle: "Every victory begins with a single, decisive action.", text: "At DoShah, we see the digital landscape as a grand chessboard. Your business is the King, and every move matters. Our purpose is to guide you through the complex game of technology, ensuring every step is strategic, powerful, and leads to dominance." },
    { title: "Developing the Position", subtitle: "We build formidable structures that stand the test of time.", text: "A strong opening is nothing without a solid mid-game. We develop robust digital infrastructure, from bespoke software to scalable cloud solutions, positioning your brand for sustained growth and resilience against market pressures." },
    { title: "Controlling the Center", subtitle: "Dominate your market by capturing its core.", text: "We identify the critical center of your industry and deploy targeted strategies to establish your authority. Through data-driven insights and cutting-edge marketing, we ensure your voice is the one that commands attention." },
    { title: "The Art of the Exchange", subtitle: "Knowing when to trade, when to hold, and when to strike.", text: "The market is dynamic. We help you navigate competitive exchanges, turning potential threats into opportunities. Our agile approach ensures you sacrifice nothing of value, and gain a strategic advantage with every interaction." },
    { title: "Forks, Pins, and Skewers", subtitle: "Deploying advanced tactics to outmaneuver the competition.", text: "Our team of expert strategists and engineers are masters of digital tactics. We implement sophisticated solutions that lock down your assets, pressure competitors, and create pathways to victory that others don't see." },
    { title: "The Endgame", subtitle: "Converting advantage into a decisive win.", text: "As the board simplifies, precision is everything. We refine your digital presence, optimize every conversion path, and ensure your final push to market leadership is flawless. No stalemates, only checkmates." },
    { title: "Checkmate", subtitle: "A new reign begins.", text: "The old ways are over. Your competitors' pieces are scattered. With DoShah as your strategic partner, you don't just win the game—you change it. A new era of leadership is here." },
];

const Preloader = ({ isLoading, progress }: { isLoading: boolean; progress: number }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isLoading) {
      gsap.to(preloaderRef.current, {
        opacity: 0, duration: 0.8, ease: "power2.inOut",
        onComplete: () => { gsap.set(preloaderRef.current, { display: "none" }); },
      });
      document.body.classList.remove("no-scroll");
    } else {
      document.body.classList.add("no-scroll");
    }
  }, [isLoading]);
  return (
    <div ref={preloaderRef} className={cn("fixed inset-0 bg-background flex flex-col items-center justify-center z-[100]", isLoading ? "opacity-100" : "opacity-0 pointer-events-none")}>
      <h1 className="font-headline text-5xl md:text-7xl text-primary mb-8 animate-pulse">DoShah</h1>
      <div className="w-48">
        <Progress value={progress} className="h-1 bg-primary-foreground/20" />
        <p className="text-center text-xs text-foreground/50 mt-2">{Math.round(progress)}%</p>
      </div>
    </div>
  );
};

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const gameSectionRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  const hasReachedCheckmateRef = useRef(false);

  useEffect(() => { setIsMounted(true); }, []);

  // Spotlight logic
  useEffect(() => {
    if (!isMounted) return;
    const handleMouseMove = (e: MouseEvent) => {
      if(spotlightRef.current) {
        gsap.to(spotlightRef.current, { x: e.clientX, y: e.clientY, duration: 0.5 });
        gsap.to(spotlightRef.current, { opacity: 1, duration: 1 });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMounted]);

  // Preload Logic
  useEffect(() => {
    if (!isMounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 1920; canvas.height = 1080;
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = `${CDN_URL}frame_${i.toString().padStart(3, '0')}_delay-0.042s.webp`;
      img.onload = () => { framesRef.current[i] = img; setLoadedCount(prev => prev + 1); };
      img.onerror = () => setLoadedCount(prev => prev + 1);
    }
  }, [isMounted]);

  useEffect(() => {
    if (loadedCount === TOTAL_FRAMES && isLoading) setTimeout(() => setIsLoading(false), 500);
  }, [loadedCount, isLoading]);

  const drawFrame = (frame: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    const frameIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.floor(frame)));
    const img = framesRef.current[frameIndex];
    if (context && img?.complete) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  };

  useEffect(() => {
    if (!isMounted || isLoading) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    const ctx = gsap.context(() => {
      // Main Scroll Control
      ScrollTrigger.create({
        trigger: mainRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.1,
        onUpdate: (self) => {
          if (!canvas || !context) return;
          const p = self.progress;

          // 1. TOP RESET & FADE
          if (p < 0.02) {
            context.clearRect(0, 0, canvas.width, canvas.height);
            canvas.style.opacity = "0";
            hasReachedCheckmateRef.current = false;
            return;
          }

          if (p < 0.15) {
            canvas.style.opacity = ((p - 0.02) / 0.13 * 0.7).toString();
          } else {
            canvas.style.opacity = "0.7";
          }

          // 2. CHECKMATE LOCK TRIGGER (Section 7)
          const checkmateThreshold = 0.76; 
          if (p >= checkmateThreshold) hasReachedCheckmateRef.current = true;

          let frame;
          if (hasReachedCheckmateRef.current) {
            frame = TOTAL_FRAMES - 1;
          } else {
            const animStart = 0.05;
            const animEnd = 0.76; 
            if (p <= animStart) {
              frame = 0;
            } else {
              const rangeProgress = Math.min(1, (p - animStart) / (animEnd - animStart));
              frame = rangeProgress * (TOTAL_FRAMES - 1);
            }
          }
          drawFrame(frame);
        },
      });

      // Progress Bar Animation
      gsap.to(progressRef.current, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: mainRef.current, start: "top top", end: "bottom bottom", scrub: true }
      });

      // Section Text Animations
      gsap.utils.toArray<HTMLElement>(".story-section").forEach((section) => {
        gsap.fromTo(section.querySelectorAll(".section-heading, .section-subtitle, .section-text"),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.1, scrollTrigger: { trigger: section, start: "top center+=100", end: "center center", scrub: 1.5 } }
        );
      });

      // Chess Game Section Fade
      gsap.fromTo(gameSectionRef.current, { opacity: 0 }, {
        opacity: 1, scrollTrigger: { trigger: gameSectionRef.current, start: "top 80%", end: "top 40%", scrub: true }
      });

    }, mainRef);
    return () => ctx.revert();
  }, [isMounted, isLoading]);

  if (!isMounted) return null;

  return (
    <div ref={mainRef} className="bg-background text-foreground" suppressHydrationWarning>
      {/* Scroll Progress Bar */}
      <div ref={progressRef} className="fixed top-0 left-0 h-[2px] w-full z-[101] origin-left bg-primary" style={{ transform: 'scaleX(0)' }} />
      
      <Preloader isLoading={isLoading} progress={(loadedCount / TOTAL_FRAMES) * 100} />

      {/* Spotlight Effect */}
      <div ref={spotlightRef} className="fixed w-[600px] h-[600px] rounded-full opacity-0 pointer-events-none z-[5] bg-[radial-gradient(circle,rgba(139,0,0,0.1)_0%,transparent_70%)] blur-[100px]" style={{ top: 0, left: 0, transform: 'translate(-50%, -50%)' }} />
      
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full object-cover z-[1] pointer-events-none" style={{ opacity: 0 }} />
      <div className="fixed inset-0 z-[2] pointer-events-none bg-[radial-gradient(circle,transparent_20%,rgba(0,0,0,0.8)_100%)]" />

      {/* RESTORED LOGO AND HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-transparent">
        <h1 className="font-headline text-3xl text-primary" style={{ textShadow: '0px 2px 10px rgba(139, 0, 0, 0.3)'}}>DoShah</h1>
        <Button variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/50 hover:bg-primary-foreground hover:text-background">Contact Us</Button>
      </header>

      <div className="relative z-10">
        {sectionsContent.map((section, index) => (
          <section key={index} className="min-h-screen flex items-center justify-center p-8 story-section bg-transparent">
            <div className="max-w-3xl text-center">
              <h2 className="font-headline text-5xl md:text-7xl mb-4 text-primary section-heading uppercase tracking-tighter">{section.title}</h2>
              <h3 className="text-xl md:text-2xl text-foreground/80 mb-6 italic section-subtitle">{section.subtitle}</h3>
              <p className="text-lg text-foreground/90 font-body leading-relaxed section-text">{section.text}</p>
            </div>
          </section>
        ))}
        
        <section ref={gameSectionRef} className="min-h-[120vh] flex flex-col items-center justify-center relative z-10 bg-transparent py-20">
          <div className="text-center mb-8">
            <h2 className="font-headline text-5xl md:text-7xl mb-2 text-primary uppercase">The Arena</h2>
            <p className="text-lg text-foreground/60">Challenge the Kings.</p>
          </div>
          <ChessGame />
          <Button size="lg" className="mt-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-10 py-6 text-xl animate-pulse">
            Pre-Order the Physical Set
          </Button>
        </section>
      </div>
    </div>
  );
}