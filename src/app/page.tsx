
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
      title: "Checkmate",
      subtitle: "A new reign begins.",
      text: "The old ways are over. Your competitors' pieces are scattered. With DoShah as your strategic partner, you don't just win the game—you change it. A new era of leadership is here.",
    },
];

const Preloader = ({ isLoading, progress }: { isLoading: boolean; progress: number }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading) {
      gsap.to(preloaderRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(preloaderRef.current, { display: "none" });
        },
      });
      document.body.classList.remove("no-scroll");
    } else {
      document.body.classList.add("no-scroll");
    }
  }, [isLoading]);
  
  return (
    <div
      ref={preloaderRef}
      className={cn(
        "fixed inset-0 bg-background flex flex-col items-center justify-center z-[100] transition-opacity duration-500",
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <h1 className="font-headline text-5xl md:text-7xl text-primary mb-8 animate-pulse">
        DoShah
      </h1>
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
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const gameSectionRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const handleMouseMove = (event: MouseEvent) => {
        if(spotlightRef.current) {
            gsap.to(spotlightRef.current, {
                x: event.clientX,
                y: event.clientY,
                duration: 0.5,
                ease: 'power2.out'
            });

            if (spotlightRef.current.style.opacity !== '1') {
                gsap.to(spotlightRef.current, {
                    opacity: 1,
                    duration: 1,
                    ease: 'power2.out'
                });
            }
        }
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [isMounted]);

  const drawFrame = (frame: number, canDraw: boolean, isLocked: boolean) => {
    if (!canvasRef.current) return;
    const context = canvasRef.current.getContext("2d", { alpha: true });
    if (!context) return;
    
    if (!canDraw && !isLocked) {
      context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      return;
    };
    
    const frameIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.floor(frame)));
    const currentFrameImage = framesRef.current[frameIndex];

    if (currentFrameImage && currentFrameImage.complete) {
      context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      context.drawImage(currentFrameImage, 0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  useEffect(() => {
    if (!isMounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const preloadImages = () => {
        for (let i = 0; i < TOTAL_FRAMES; i++) {
          const paddedFrame = i.toString().padStart(3, '0');
          const url = `${CDN_URL}frame_${paddedFrame}_delay-0.042s.webp`;
          const fallbackUrl = `${CDN_URL}frame_${paddedFrame}_delay-0.041s.webp`;
          
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.src = url;
          
          const handleLoad = () => {
            framesRef.current[i] = img;
            setLoadedCount(prev => prev + 1);
          };
  
          img.onload = handleLoad;
  
          img.onerror = () => {
            const fallbackImg = new Image();
            fallbackImg.crossOrigin = 'anonymous';
            fallbackImg.src = fallbackUrl;
            fallbackImg.onload = () => {
                framesRef.current[i] = fallbackImg;
                setLoadedCount(prev => prev + 1);
            };
            fallbackImg.onerror = () => {
               if (i > 0 && framesRef.current[i - 1]) {
                 framesRef.current[i] = framesRef.current[i - 1];
               }
               setLoadedCount(prev => prev + 1);
            }
          };
        }
      };

    preloadImages();

  }, [isMounted]);

  useEffect(() => {
    if (loadedCount === TOTAL_FRAMES) {
        if(isLoading) {
            setTimeout(() => setIsLoading(false), 500); 
        }
    }
  }, [loadedCount, isLoading]);


  useEffect(() => {
    if (!isMounted || isLoading) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    let isLocked = false;
    let canDraw = false;
    const context = canvas.getContext("2d");

    const ctx = gsap.context(() => {
            
      ScrollTrigger.create({
        trigger: mainRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        onUpdate: (self) => {
          if (!canvas || !context) return;
          const progress = self.progress;
          
          // --- Reset Logic ---
          if (progress < 0.02) {
            isLocked = false;
            canDraw = false;
            context.clearRect(0, 0, canvas.width, canvas.height);
            drawFrame(0, false, false);
          } else if (progress > 0.05) {
            canDraw = true;
          }

          // --- Lock Logic ---
          if (progress >= 0.85) {
            isLocked = true;
          }
          
          // --- Animation Logic ---
          let frame;
          if (isLocked) {
            frame = TOTAL_FRAMES - 1;
          } else {
            frame = progress * (TOTAL_FRAMES - 1);
          }
          drawFrame(frame, canDraw, isLocked);
          
          // --- Opacity Logic ---
          let alpha = Math.min(0.7, Math.max(0, (progress - 0.05) / (0.20 - 0.05) * 0.7));
          if(progress < 0.05) alpha = 0;
          if(progress > 0.20) alpha = 0.7;
          canvas.style.opacity = alpha.toString();

          // --- Game Section Opacity ---
          if(gameSectionRef.current){
            let gameAlpha = 1;
            if(progress < 0.95 && progress > 0.85) {
                gameAlpha = (progress - 0.85) / (0.95 - 0.85);
            } else if (progress <= 0.85) {
                gameAlpha = 0;
            }
            gameSectionRef.current.style.opacity = gameAlpha.toString();
          }

        },
      });

      gsap.to(progressRef.current, {
        scaleX: 1,
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          ease: "none",
        },
      });


      const sections = gsap.utils.toArray<HTMLElement>(".story-section");
      sections.forEach((section, index) => {
        const textContent = section.querySelector<HTMLElement>(".text-content");
        
        if (textContent) {
          gsap.fromTo(textContent, 
            { y: 0 }, 
            {
              y: '-20%',
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              }
            }
          );
        }

        const heading = section.querySelector<HTMLElement>(".section-heading");
        if (heading) {
            const words = heading.querySelectorAll(".word-span");
            gsap.fromTo(words, {
                opacity: 0,
                y: 20,
                filter: "blur(5px)"
            }, {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1,
                ease: "power2.out",
                stagger: 0.1,
                scrollTrigger: {
                    trigger: section,
                    start: "top center+=150",
                    end: "center center",
                    scrub: 1.5,
                }
            });
        }
        
        const otherContent = section.querySelectorAll<HTMLElement>(".section-subtitle, .section-text");
        gsap.fromTo(otherContent,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              start: "top center+=100",
              end: "center center",
              scrub: 1.5,
            },
          }
        );
      });
      
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);

    }, mainRef);

    return () => {
      ctx.revert();
    }
  }, [isMounted, isLoading]);

  if (!isMounted) {
    return null;
  }

  return (
    <div ref={mainRef} className="text-foreground bg-transparent" suppressHydrationWarning>
      <div 
        ref={progressRef} 
        className="fixed top-0 left-0 h-[2px] w-full z-[101] origin-left" 
        style={{ 
          background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--foreground)))',
          transform: 'scaleX(0)'
        }} 
      />
      <Preloader isLoading={isLoading} progress={(loadedCount / TOTAL_FRAMES) * 100} />

      <div 
        ref={spotlightRef}
        className="fixed w-[600px] h-[600px] rounded-full opacity-0"
        style={{
            background: 'radial-gradient(circle, rgba(139, 0, 0, 0.1) 0%, transparent 70%)',
            filter: 'blur(100px)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 5,
            top: 0,
            left: 0,
            transform: 'translate(-50%, -50%)',
        }}
      />
      
      <canvas ref={canvasRef} className="w-full h-full object-cover opacity-0" style={{position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none', transition: 'opacity 0.4s ease-out' }} />
      <div
        className="fixed inset-0 z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, transparent 20%, rgba(0,0,0,0.8) 100%)',
        }}
      />

      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-transparent">
        <h1 className="font-headline text-3xl text-primary" style={{ textShadow: '0px 2px 10px rgba(139, 0, 0, 0.3)'}}>DoShah</h1>
        <Button variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/50 hover:bg-primary-foreground hover:text-background">Contact Us</Button>
      </header>
      
      <div className="relative z-10">
        <div ref={storyContainerRef} className="relative content-container bg-transparent">
            {sectionsContent.map((section, index) => (
              <section
                key={index}
                className="min-h-screen flex items-center justify-center p-8 md:p-16 story-section bg-transparent"
              >
                <div className="max-w-3xl text-center text-content" style={{ textShadow: '0px 2px 10px rgba(0,0,0,0.8)'}}>
                  <h2 className="font-headline text-5xl md:text-7xl mb-4 text-primary section-heading" style={{ textShadow: '0 0 10px rgba(139, 0, 0, 0.3)'}}>
                    {section.title.split(' ').map((word, i) => <span key={i} className="inline-block word-span">{word}&nbsp;</span>)}
                  </h2>
                  <h3 className="text-xl md:text-2xl text-foreground/80 mb-6 font-body italic section-subtitle">
                    {section.subtitle}
                  </h3>
                  <p className="text-lg text-foreground/90 font-body leading-relaxed section-text">
                    {section.text}
                  </p>
                </div>
              </section>
            ))}
        </div>
        <section ref={gameSectionRef} className="min-h-screen flex flex-col items-center justify-center relative z-10 bg-transparent game-section" style={{ transition: 'opacity 0.4s ease-out' }}>
          <div className="text-center mb-8">
            <h2 className="font-headline text-5xl md:text-7xl mb-2 text-primary" style={{ textShadow: '0 0 10px rgba(139, 0, 0, 0.3)'}}>
              Strategic Masters at Your Service.
            </h2>
            <p className="text-lg text-foreground/60" style={{ textShadow: '0px 2px 10px rgba(0,0,0,0.8)'}}>
                Challenge the Kings.
            </p>
          </div>
          <ChessGame />
          <Button size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full animate-pulse">
              Pre-Order the Physical Set
          </Button>
        </section>
      </div>

    </div>
  );
}

    

    