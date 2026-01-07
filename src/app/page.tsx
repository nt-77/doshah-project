"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ChessGame from "@/components/chess-game";
import { KingIcon } from "@/components/icons/king-icon";
import { PawnIcon } from "@/components/icons/pawn-icon";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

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
  const mainRef = useRef<HTMLDivElement>(null);
  const fallingKingRef = useRef<HTMLDivElement>(null);
  const landingSectionRef = useRef<HTMLDivElement>(null);
  const kingsLandingRef = useRef<HTMLDivElement>(null);
  const boardContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Falling King Animation
      gsap.fromTo(
        fallingKingRef.current,
        { y: "-100vh", rotation: -180 },
        {
          y: "100vh",
          rotation: 720,
          ease: "power1.in",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Hide falling king when it reaches the end
      ScrollTrigger.create({
        trigger: landingSectionRef.current,
        start: "top bottom",
        onEnter: () => gsap.to(fallingKingRef.current, { opacity: 0, duration: 0.1 }),
        onLeaveBack: () => gsap.to(fallingKingRef.current, { opacity: 1, duration: 0.1 }),
      });

      // Landing Section Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: landingSectionRef.current,
          start: "top center",
        },
      });

      tl.from(kingsLandingRef.current, {
        y: -200,
        opacity: 0,
        duration: 1.5,
        ease: "bounce.out",
      }).from(
        boardContainerRef.current,
        {
          opacity: 0,
          scale: 0.8,
          duration: 1,
          ease: "power3.out",
        },
        "-=1"
      );
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="bg-background text-foreground">
      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
        <h1 className="font-headline text-3xl text-foreground">DoShah</h1>
        <Button variant="outline" className="bg-transparent text-foreground border-foreground/50 hover:bg-foreground hover:text-background">Contact Us</Button>
      </header>

      {/* This element is for the animation only */}
      <div ref={fallingKingRef} className="fixed top-0 right-[10%] z-10 hidden md:block">
        <KingIcon className="w-24 h-24 text-primary" />
      </div>

      <div className="relative">
        {sectionsContent.map((section, index) => (
          <section
            key={index}
            className="min-h-screen flex items-center justify-center p-8"
          >
            <div className="max-w-2xl text-center">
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
          ref={landingSectionRef}
          className="min-h-screen flex flex-col items-center justify-center gap-12 p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <PawnIcon className="absolute top-[10%] left-[15%] text-foreground rotate-45 w-12 h-12" />
            <PawnIcon className="absolute top-[80%] left-[5%] text-foreground -rotate-12 w-16 h-16" />
            <PawnIcon className="absolute top-[20%] right-[10%] text-foreground rotate-12 w-20 h-20" />
            <PawnIcon className="absolute top-[75%] right-[25%] text-foreground rotate-[30deg] w-10 h-10" />
            <PawnIcon className="absolute top-[50%] left-[25%] text-foreground -rotate-45 w-14 h-14" />
          </div>

          <div className="text-center relative">
            <h2 className="font-headline text-5xl md:text-7xl text-primary mb-2">
              Play Against The Kings
            </h2>
            <p className="text-lg text-foreground/60 mb-8">
              Strategy is our domain. Make your move.
            </p>
            <div
              ref={kingsLandingRef}
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-end gap-4"
            >
              <KingIcon className="w-24 h-24 text-foreground" />
              <KingIcon className="w-24 h-24 text-foreground" />
            </div>
          </div>

          <div ref={boardContainerRef} className="relative">
            <ChessGame />
          </div>
        </section>
      </div>
    </div>
  );
}
