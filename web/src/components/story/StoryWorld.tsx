"use client";

import React, { useEffect, useRef } from "react";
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

export function StoryWorld() {
  const rootRef = useRef<HTMLDivElement | null>(null);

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

      // Playground football rally: rolls fast off each kick along the grass, naturally decelerating
      const ball = root.querySelector('[data-story="playground-ball"]');
      const ballSpin = root.querySelector('[data-story="ball-spin"]');
      const p1Leg = root.querySelector('[data-story="p1-kick-leg"]');
      const p2Leg = root.querySelector('[data-story="p2-kick-leg"]');

      if (ball && ballSpin && p1Leg && p2Leg) {
        gsap.set(ball, { x: 178, y: 252 });
        gsap.set(ballSpin, { rotation: 0, svgOrigin: "14 14" });
        const rally = gsap.timeline({ repeat: -1 });
        rally
          // Kid 1 winds leg back and strikes
          .to(p1Leg, { rotation: 22, svgOrigin: "29 60", duration: 0.2, ease: "power1.in" })
          .to(p1Leg, { rotation: -32, svgOrigin: "29 60", duration: 0.12, ease: "power3.out" })
          // Ball rolls along the ground: fast start -> natural friction slowdown (power3.out)
          .to(ball, { x: 342, y: 252, duration: 1.15, ease: "power3.out" }, "<0.05")
          .to(ballSpin, { rotation: 540, svgOrigin: "14 14", duration: 1.15, ease: "power3.out" }, "<")
          // Subtle follow-through return of Kid 1 leg
          .to(p1Leg, { rotation: 0, svgOrigin: "29 60", duration: 0.35, ease: "sine.out" }, "-=0.8")
          // Kid 2 winds leg back and strikes back
          .to(p2Leg, { rotation: -22, svgOrigin: "21 58", duration: 0.2, ease: "power1.in" })
          .to(p2Leg, { rotation: 32, svgOrigin: "21 58", duration: 0.12, ease: "power3.out" })
          // Ball rolls fast back left -> naturally slows down at Kid 1's foot
          .to(ball, { x: 178, y: 252, duration: 1.15, ease: "power3.out" }, "<0.05")
          .to(ballSpin, { rotation: 0, svgOrigin: "14 14", duration: 1.15, ease: "power3.out" }, "<")
          // Subtle follow-through return of Kid 2 leg
          .to(p2Leg, { rotation: 0, svgOrigin: "21 58", duration: 0.35, ease: "sine.out" }, "-=0.8");
      }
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
