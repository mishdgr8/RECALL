'use client';

import { ReactNode } from 'react';
import { ReactLenis } from 'lenis/react';

/**
 * Sitewide Smooth Scroll Wrapper (Lenis Root)
 * Handles all vertical scrolling animations and ensures 
 * a premium, native feel across the entire experience.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
    const lenisOptions = {
        lerp: 0.1,             // Adjust for smoothness speed
        duration: 1.2,          // Total scroll duration
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 2,
        infinite: false,
    };

    return (
        <ReactLenis root options={lenisOptions}>
            {children}
        </ReactLenis>
    );
}
