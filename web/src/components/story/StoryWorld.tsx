"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NoticeTicker } from "@/components/home/NoticeTicker";
import { SceneArrival } from "@/components/story/SceneArrival";
import { SceneWelcome } from "@/components/story/SceneWelcome";
import { SceneClassroom } from "@/components/story/SceneClassroom";
import { SceneActivities } from "@/components/story/SceneActivities";
import { SceneAchievements } from "@/components/story/SceneAchievements";
import { SceneEntrance } from "@/components/story/SceneEntrance";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: "scene-arrival", label: "Arrival" },
  { id: "scene-welcome", label: "Heritage" },
  { id: "scene-classroom", label: "Classroom" },
  { id: "scene-activities", label: "Campus" },
  { id: "scene-achievements", label: "Notices" },
  { id: "scene-entrance", label: "Admissions" },
];

export function StoryWorld() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState("scene-arrival");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }

      // track active chapter
      const marker = window.scrollY + window.innerHeight * 0.42;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= marker) {
          current = ch.id;
        }
      }
      setActiveChapter(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero title gentle entrance
      gsap.from('[data-story="hero-copy"] > *', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
      });

      // School bus idle suspension bob + soft exhaust puffs
      gsap.to('[data-story="bus-body"]', {
        y: -2.2,
        duration: 0.95,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap
        .timeline({ repeat: -1, repeatDelay: 0.8 })
        .fromTo(
          '[data-story="bus-puff-1"]',
          { opacity: 0.65, x: 0, y: 0, scale: 0.7 },
          { opacity: 0, x: -24, y: -14, scale: 1.5, duration: 1.4, ease: "power1.out" }
        )
        .fromTo(
          '[data-story="bus-puff-2"]',
          { opacity: 0.5, x: 0, y: 0, scale: 0.65 },
          { opacity: 0, x: -32, y: -18, scale: 1.65, duration: 1.6, ease: "power1.out" },
          "-=1.0"
        );

      // Waiting girl rhythmic hand wave around exact shoulder joint
      gsap.to('[data-story="girl-wave"]', {
        rotation: 18,
        svgOrigin: "29 39",
        duration: 0.65,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Articulated schoolboy running naturally toward the bus with locked SVG hip/shoulder pivots
      const boy = root.querySelector('[data-story="running-boy"]');
      const legF = root.querySelector('[data-story="boy-leg-front"]');
      const legB = root.querySelector('[data-story="boy-leg-back"]');
      const armF = root.querySelector('[data-story="boy-arm-front"]');
      const armB = root.querySelector('[data-story="boy-arm-back"]');
      const boyBody = root.querySelector('[data-story="boy-body"]');
      const boyBag = root.querySelector('[data-story="boy-bag"]');

      if (boy && legF && legB && armF && armB && boyBody && boyBag) {
        const stride = gsap.timeline({ repeat: 8, yoyo: true });
        stride
          .to(legF, { rotation: 22, svgOrigin: "30 60", duration: 0.24, ease: "sine.inOut" }, 0)
          .to(legB, { rotation: -22, svgOrigin: "25 60", duration: 0.24, ease: "sine.inOut" }, 0)
          .to(armF, { rotation: -22, svgOrigin: "24 43", duration: 0.24, ease: "sine.inOut" }, 0)
          .to(armB, { rotation: 22, svgOrigin: "29 43", duration: 0.24, ease: "sine.inOut" }, 0)
          .to(boyBody, { y: -4.5, duration: 0.24, ease: "sine.out" }, 0)
          .to(boyBag, { rotation: -5, svgOrigin: "22 46", duration: 0.24, ease: "sine.inOut" }, 0);

        const boyMaster = gsap.timeline();
        boyMaster
          .to(boy, {
            x: "+=265",
            duration: 3.9,
            ease: "power2.out",
          })
          .add(() => {
            stride.kill();
            gsap.to([legF, legB, armF, armB, boyBag], {
              rotation: 0,
              duration: 0.35,
              ease: "power2.out",
            });
            gsap.to(boyBody, { y: 0, duration: 0.3 });
            // Natural forward-backward waiting sway beside the bus
            gsap.to(boy, {
              x: "+=12",
              duration: 2.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
            gsap.to(boyBody, {
              y: -2,
              duration: 1.4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
            gsap.to('[data-story="boy-head"]', {
              rotation: 4.5,
              svgOrigin: "28 36",
              duration: 1.9,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          });
      }

      // Birds occasional curved flights across the sky
      gsap.fromTo(
        '[data-story="bird-group-1"]',
        { x: -80, y: 12 },
        {
          x: 1620,
          y: -38,
          duration: 18,
          repeat: -1,
          repeatDelay: 4,
          ease: "none",
        }
      );
      gsap.fromTo(
        '[data-story="bird-group-2"]',
        { x: -120, y: -10 },
        {
          x: 1680,
          y: 28,
          duration: 23,
          delay: 6,
          repeat: -1,
          repeatDelay: 5,
          ease: "none",
        }
      );

      // Playground bouncing football & cheering arm
      gsap.to('[data-story="playground-ball"]', {
        y: -28,
        x: 34,
        rotation: 160,
        duration: 1.25,
        repeat: -1,
        yoyo: true,
        ease: "power2.out",
      });
      gsap.to('[data-story="player-2-arm"]', {
        rotation: -18,
        svgOrigin: "33 40",
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to('[data-story="teacher-arm"]', {
        rotation: -9,
        svgOrigin: "286 168",
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to('[data-story="student-raise"]', {
        rotation: -10,
        svgOrigin: "126 242",
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Responsive ScrollTrigger choreography
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // Layered arrival parallax
        root.querySelectorAll<SVGGElement>("[data-parallax]").forEach((el) => {
          const factor = Number(el.dataset.parallax) || 0.2;
          gsap.to(el, {
            y: factor * 110,
            ease: "none",
            scrollTrigger: {
              trigger: "#scene-arrival",
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        });

        // Subtle camera push-in on school building as you scroll down
        gsap.to('[data-story="school-building"]', {
          scale: 1.045,
          transformOrigin: "center bottom",
          ease: "none",
          scrollTrigger: {
            trigger: "#scene-arrival",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });

      // Scroll-triggered reveals for scenes 2–5 (lightweight on mobile & desktop)
      const revealBlocks = [
        { trigger: "#scene-welcome", target: '[data-story="welcome-arch"], [data-story="welcome-text"]' },
        { trigger: "#scene-classroom", target: '[data-story="classroom-header"], [data-story="classroom-art"]' },
        { trigger: "#scene-activities", target: '[data-story="playground-art"], [data-story="activities-text"]' },
        { trigger: "#scene-achievements", target: '[data-story="achievements-left"], [data-story="noticeboard-art"]' },
      ];

      revealBlocks.forEach(({ trigger, target }) => {
        gsap.from(target, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger,
            start: "top 78%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* Thin golden scroll progress bar on mobile/desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#7f1d1d] via-[#d97706] to-[#f59e0b]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Quick Chapter Progress Dots (desktop right edge) */}
      <nav
        aria-label="Story chapters"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
      >
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-2"
              aria-label={`Jump to ${ch.label}`}
            >
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm transition ${
                  active
                    ? "bg-[#7f1d1d] text-amber-200 opacity-100"
                    : "bg-white/90 text-stone-700 opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`rounded-full border transition-all ${
                  active
                    ? "h-3 w-3 border-white bg-[#d97706] shadow"
                    : "h-2.5 w-2.5 border-stone-400/70 bg-white/80 group-hover:border-[#7f1d1d]"
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* Curved live notice pill tucked gracefully over the top sky */}
      <div className="relative">
        <div className="absolute inset-x-0 top-3 z-30">
          <NoticeTicker overlay />
        </div>
        <SceneArrival />
      </div>

      <SceneWelcome />
      <SceneClassroom />
      <SceneActivities />
      <SceneAchievements />
      <SceneEntrance />
    </div>
  );
}
