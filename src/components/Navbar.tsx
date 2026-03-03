'use client';

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const container = useRef<HTMLDivElement>(null);
    const circleRef = useRef<HTMLDivElement>(null);
    const megaMenuRef = useRef<HTMLDivElement>(null);
    const hoverTimeout = useRef<NodeJS.Timeout | null>(null);
    const [isPill, setIsPill] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);

    // GSAP contextSafe for hover events
    const { contextSafe } = useGSAP(() => {
        if (!container.current || !circleRef.current) return;

        const containerWidth = container.current.offsetWidth;
        const moveDist = (containerWidth / 2) + 100; // Extra distance to go fully off-screen

        const tl = gsap.timeline({ delay: 0.5 });

        // Circle animation: moves left, wraps right, returns to center
        tl.to(circleRef.current, {
            x: -moveDist,
            duration: 1.0,
            ease: 'power2.in',
        })
            .set(circleRef.current, {
                x: moveDist,
            })
            .to(circleRef.current, {
                x: 0,
                duration: 1.0,
                ease: 'power2.out',
            });

        // Reveal nav items (options on left, buttons on right)
        tl.from('.reveal-item', {
            opacity: 0,
            y: 15,
            duration: 0.8,
            stagger: {
                amount: 0.6,
                from: 'center'
            },
            ease: 'power2.out',
        }, "-=1.0");

        // Logo text reveal
        tl.from('.navbar-logo-text', {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
        }, "-=0.3");

        // ScrollTrigger for Pill Mode (Threshold of 20px)
        ScrollTrigger.create({
            start: 20,
            onEnter: () => setIsPill(true),
            onLeaveBack: () => setIsPill(false),
        });

    }, { scope: container });

    const openMenu = contextSafe(() => {
        if (!megaMenuRef.current) return;

        gsap.to(megaMenuRef.current, {
            y: 0,
            opacity: 1,
            pointerEvents: 'auto',
            duration: 0.5,
            ease: 'power4.out',
            display: 'block',
        });

        // Block reveal text animation for the left list items
        gsap.fromTo('.mega-menu-item-text', {
            y: '100%',
        }, {
            y: '0%',
            duration: 0.6,
            stagger: 0.05,
            ease: 'power4.out',
            delay: 0.1,
            overwrite: 'auto'
        });

        // Also subtle reveal for the descriptions
        gsap.fromTo('.mega-menu-item-desc', {
            opacity: 0,
            y: 10,
        }, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power4.out',
            delay: 0.15,
            overwrite: 'auto'
        });
    });

    const closeMenu = contextSafe(() => {
        if (!megaMenuRef.current) return;

        gsap.to(megaMenuRef.current, {
            y: -15,
            opacity: 0,
            pointerEvents: 'none',
            duration: 0.3,
            ease: 'power3.in',
            onComplete: () => {
                gsap.set(megaMenuRef.current, { display: 'none' });
            }
        });
    });

    const handleMouseEnter = () => {
        if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
        openMenu();
    };

    const handleMouseLeave = () => {
        hoverTimeout.current = setTimeout(() => {
            closeMenu();
        }, 150);
    };

    const navLinks = [
        'Products',
        'Case Studies',
        'API Docs',
        'Pricing'
    ];

    const productItems = [
        { title: "Meeting Bot API", desc: "Extract insights from video calls seamlessly." },
        { title: "Desktop Recording SDK", desc: "Build native capturing directly into your app." },
        { title: "Calendar Integration", desc: "Automate scheduling and sync calendars." },
        { title: "Storage and Playback", desc: "Securely host and stream video content." },
        { title: "Mobile Recording SDK", desc: "Capture high-quality audio and video." }
    ];

    return (
        <div
            ref={container}
            className={`navbar-wrapper ${isPill ? 'is-pill' : ''} ${isHovered ? 'pill-hover' : ''}`}
            onMouseEnter={() => isPill && setIsHovered(true)}
            onMouseLeave={() => isPill && setIsHovered(false)}
        >
            <nav className="navbar">

                {/* LEFT: Options */}
                <div className="navbar-left">
                    <ul className="navbar-links">
                        {navLinks.map((link) => (
                            <li
                                key={link}
                                className="navbar-link-wrapper"
                                onMouseEnter={link === 'Products' ? handleMouseEnter : undefined}
                                onMouseLeave={link === 'Products' ? handleMouseLeave : undefined}
                            >
                                <span className={`navbar-link reveal-item ${link === 'Products' ? 'has-dropdown' : ''}`} style={{ display: 'inline-block' }}>
                                    {link}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CENTER: Logo */}
                <div className="navbar-center logo-container">
                    <div ref={circleRef} className="navbar-logo-circle"></div>
                    <span className="navbar-logo-text text-gradient">recall.ai</span>
                </div>

                {/* RIGHT: Actions */}
                <div className="navbar-right">
                    <div className="navbar-actions">
                        <button className="navbar-button login-btn reveal-item">
                            Login
                        </button>
                        <button className="navbar-button start-btn reveal-item">
                            Start for free
                        </button>
                    </div>
                </div>

            </nav>

            {/* Mega Menu Dropdown */}
            <div
                ref={megaMenuRef}
                className="mega-menu"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <div className="mega-menu-content">
                    <div className="mega-menu-left">
                        {productItems.map((item, i) => (
                            <div key={i} className="mega-menu-item-container">
                                <div className="mega-menu-item-wrapper">
                                    <div className="mega-menu-item-text">{item.title}</div>
                                </div>
                                <p className="mega-menu-item-desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mega-menu-right">
                        <p className="mega-menu-section-title">Latest Updates</p>
                        <div className="mega-menu-cards">
                            <div className="mega-menu-card">
                                <div className="mega-menu-image img-1"></div>
                                <p className="mega-menu-card-text">Recall brings unified intelligence to Zoom and Teams</p>
                            </div>
                            <div className="mega-menu-card">
                                <div className="mega-menu-image img-2"></div>
                                <p className="mega-menu-card-text">5 ways to implement our Desktop Recording SDK</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
