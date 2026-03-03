'use client';

import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, InertiaPlugin, MorphSVGPlugin);
}


export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const bubblePathRef = useRef<SVGPathElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  useGSAP(() => {
    // Split Text setup for box reveal
    const split = new SplitText(".hero__text-content", {
      type: "lines",
      linesClass: "line-wrapper"
    });

    // Select all split lines within the text content
    const lines = split.lines;

    // Add box reveal divs dynamically to each line
    lines.forEach(line => {
      const originalContent = line.innerHTML; // Store original content
      line.innerHTML = ''; // Clear the line's content

      const box = document.createElement("div");
      box.className = "reveal-box";
      line.appendChild(box);

      const inner = document.createElement("div");
      inner.className = "line-inner";
      inner.innerHTML = originalContent; // Restore original content to inner
      line.appendChild(inner);
    });

    // Hidden state
    gsap.set(".line-inner", { opacity: 0, y: 15 });
    gsap.set(".reveal-box", { scaleX: 0 });

    // Box Reveal Timeline
    const revealTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero__tagline",
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    const boxes = document.querySelectorAll(".reveal-box");
    const lineInners = document.querySelectorAll(".line-inner");

    revealTl.to(boxes, {
      scaleX: 1,
      duration: 0.6,
      stagger: 0.15,
      transformOrigin: "left",
      ease: "expo.inOut"
    })
      .to(lineInners, {
        opacity: 1,
        y: 0,
        duration: 0.1,
        stagger: 0.15,
      }, 0.25)
      .to(boxes, {
        scaleX: 0,
        duration: 0.6,
        stagger: 0.15,
        transformOrigin: "right",
        ease: "expo.inOut"
      }, 0.45);


    // General Hero Entrance Stagger
    const tl = gsap.timeline();
    tl.from('.water-bubble-block', {
      scale: 0.7,
      opacity: 0,
      duration: 1.2,
      ease: 'elastic.out(1, 0.75)',
      delay: 1.2
    })
      .from('.hero__actions', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.8');




    // Floating animation for the entire bubble block
    gsap.to('.water-bubble-block', {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Individual Icon organic floating motion
    const icons = gsap.utils.toArray<HTMLElement>('.icon-wrapper');
    icons.forEach((icon, i) => {
      // Use sinusoidal movement with different parameters for each icon
      gsap.to(icon, {
        y: gsap.utils.random(-8, 8),
        x: gsap.utils.random(-12, 12),
        duration: gsap.utils.random(2, 4),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.15 // Stagger initial movement
      });

      // Add subtle rotation
      gsap.to(icon, {
        rotation: gsap.utils.random(-5, 5),
        duration: gsap.utils.random(3, 5),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    // Draggable icons with inertia
    Draggable.create('.icon-wrapper', {
      bounds: ".water-bubble-block",
      edgeResistance: 0.75,
      type: "x,y",
      throwProps: true,
      inertia: true,
      onDragStart: function () {
        // Stop individual floating animation on the dragging element
        gsap.killTweensOf(this.target);
        gsap.to(this.target, { scale: 1.15, zIndex: 100 });
      },
      onDragEnd: function () {
        gsap.to(this.target, { scale: 1, zIndex: 5 });
        // Resume organic floating after a short delay
        gsap.to(this.target, {
          y: '+=0', // This is a dummy value to trigger a new tween, actual y will be set by the original floating animation
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }
    });

    // Morph the bubble background path
    const paths = [
      "M100,50 C100,80 80,100 50,100 C20,100 0,80 0,50 C0,20 20,0 50,0 C80,0 100,20 100,50", // Circle-ish
      "M100,45 C100,80 95,95 50,95 C5,95 0,80 0,45 C0,10 5,5 50,5 C95,5 100,10 100,45" // Slightly wider
    ];

    if (bubblePathRef.current) {
      gsap.to(bubblePathRef.current, {
        morphSVG: paths[1],
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    return () => {
      split.revert();
      Draggable.get(".icon-wrapper").forEach(d => d.kill());
    };


  }, { scope: container });

  const ctaItems = [
    {
      title: "Meeting Bot API",
      description: "Record video conferences through a bot joining the call. Best when explicit recording consent is needed, or for building AI agents.",
      image: "/Users/mishdgr8/.gemini/antigravity/brain/2bd05dcb-ee5a-42bf-96c9-48f9b55d24df/meeting_bot_card_bg_1772553802567.png",
      badge: "API",
      companies: ["HubSpot", "Calendly", "Circleback"],
    },
    {
      title: "Desktop Recording SDK",
      description: "Record video conferences and in-person meetings through a desktop app, without a bot in the call. Best for a stealthier recording experience.",
      image: "/Users/mishdgr8/.gemini/antigravity/brain/2bd05dcb-ee5a-42bf-96c9-48f9b55d24df/desktop_recording_card_bg_1772553818219.png",
      badge: "Desktop",
      companies: ["Cluely", "Mem", "Highlight"],
    },
    {
      title: "Mobile SDK",
      description: "Record phone calls with our Mobile SDK",
      image: "/Users/mishdgr8/.gemini/antigravity/brain/2bd05dcb-ee5a-42bf-96c9-48f9b55d24df/mobile_sdk_card_bg_1772553835009.png",
      badge: "Coming Soon",
      isComingSoon: true,
    }
  ];

  return (
    <main ref={container} className="main-container">
      {/* Expandable Gallery CTA */}
      <section
        className="cta-gallery"
        onMouseLeave={() => setActiveCardIndex(0)}
      >
        {ctaItems.map((item, idx) => (
          <div
            key={idx}
            className={`gallery-item ${activeCardIndex === idx ? 'is-active' : ''} ${item.isComingSoon ? 'coming-soon' : ''}`}
            onMouseEnter={() => setActiveCardIndex(idx)}
          >
            <div className="card-image-box">
              <img src={item.image} alt={item.title} className="card-bg-img" />
            </div>
            <div className="card-info">
              <div className="card-title-row">
                <h3 className="card-title">{item.title}</h3>
                <span className="card-badge">{item.badge}</span>
              </div>
              <p className="card-description">{item.description}</p>
              <div className="card-footer">
                {item.companies ? (
                  <div className="used-by">
                    <span className="used-by-label">Used by</span>
                    <div className="used-by-logos">
                      {item.companies.map((co, cIdx) => (
                        <span key={cIdx} className="logo-placeholder">{co}</span>
                      ))}
                    </div>
                  </div>
                ) : <div></div>}
                {!item.isComingSoon && (
                  <button className="btn-learn btn-learn--blue">Learn more</button>
                )}
                {item.isComingSoon && (
                  <button className="btn-learn btn-learn--outline">Notify me</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Hero Section */}

      <section className="hero">
        <div className="hero__content-container">
          <h1 className="hero__tagline">
            <span className="hero__text-content">
              The API to get transcripts, recordings, and metadata from meetings.
            </span>

            <div className="hero__footer">
              {/* Morphing Water Bubble Containment */}
              <div className="water-bubble-block">
                <div className="icons-layer">
                  <div className="icon-wrapper" title="Google Meet">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.5 13.5v-3c0-.825-.675-1.5-1.5-1.5h-8c-.825 0-1.5.675-1.5 1.5v5c0 .825.675 1.5 1.5 1.5h8c.825 0 1.5-.675 1.5-1.5v-2l2 2v-6l-2 2z" fill="#00AC47" /></svg>
                  </div>
                  <div className="icon-wrapper" title="MS Teams">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 13.5v-3.5h3.5v3.5H2.5zm19 0v-3.5h-3.5v3.5h3.5zM12 3.5C8.41 3.5 5.5 6.41 5.5 10c0 2.21 1.11 4.15 2.8 5.3L6 17.5v1.5h12v-1.5l-2.3-2.2c1.69-1.15 2.8-3.09 2.8-5.3 0-3.59-2.91-6.5-6.5-6.5z" fill="#4B53BC" /></svg>
                  </div>
                  <div className="icon-wrapper" title="Zoom">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5 16H7l-2-2V8l2-2h10l2 2v6l-2 2z" fill="#2D8CFF" /><path d="M14 12l2.5 2.5v-5L14 12z" fill="#fff" /></svg>
                  </div>
                  <div className="icon-wrapper" title="Slack">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.527 2.527 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.527 2.527 0 0 1 2.521 2.521a2.527 2.527 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.958 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.527 2.527 0 0 1-2.52 2.521h-2.522V8.834zM17.687 8.834a2.527 2.527 0 0 1-2.521 2.521a2.527 2.527 0 0 1-2.521-2.521V2.522A2.528 2.528 0 0 1 15.166 0a2.528 2.528 0 0 1 2.521 2.522v6.312zM15.166 18.958a2.528 2.528 0 0 1 2.521 2.522A2.528 2.528 0 0 1 15.166 24a2.527 2.527 0 0 1-2.522-2.52v-2.522h2.522zM15.166 17.687a2.527 2.527 0 0 1-2.522-2.521a2.527 2.527 0 0 1 2.522-2.521h6.313A2.528 2.528 0 0 1 24 15.166a2.528 2.528 0 0 1-2.521 2.521h-6.313z" fill="#E01E5A" /></svg>
                  </div>
                  <div className="icon-wrapper" title="Webex">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#005C97" /><path d="M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fill="#fff" /></svg>
                  </div>
                  <div className="icon-wrapper" title="Google">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.11c-.22-.66-.35-1.36-.35-2.11s.13-1.45.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51z" fill="#EA4335" /></svg>
                  </div>
                  <div className="icon-wrapper" title="Phone">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="2" width="14" height="20" rx="3" stroke="#4285F4" strokeWidth="2" /><path d="M11 19h2" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" /></svg>
                  </div>
                  <div className="icon-wrapper" title="Desktop">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="4" width="20" height="14" rx="2" stroke="#4285F4" strokeWidth="2" /><path d="M8 21h8M12 18v3" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" /></svg>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="hero__actions">
                <button className="btn btn--ghost">Get a demo</button>
                <button className="btn btn--primary">
                  Start for free
                  <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </h1>
        </div>
      </section>

      {/* Feature section */}
      < section className="features" style={{ background: '#f8faff', borderRadius: '40px 40px 0 0', marginTop: '-40px' }
      }>
        <div className="features__grid">
          <div className="feature-card glass-panel" style={{ background: 'white' }}>
            <h3 className="feature-card__title">Universal API</h3>
            <p className="feature-card__text">Integrate with any meeting platform in minutes. One API for all your meeting data needs.</p>
          </div>
          <div className="feature-card glass-panel" style={{ background: 'white' }}>
            <h3 className="feature-card__title">Real-time Data</h3>
            <p className="feature-card__text">Get transcripts and recordings as they happen. Low latency, high accuracy platform.</p>
          </div>
        </div>
      </section >
    </main >
  );
}
