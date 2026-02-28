import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function AnimatedPortraitVideo() {
    const bgRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Animate the background image moving slowly downwards and to the left
            // We use a massive tiled background to make this seamless
            gsap.to('.animated-bg-layer', {
                backgroundPosition: '100% 100%',
                ease: 'none',
                duration: 60,
                repeat: -1
            });

            // Subtle pulse on a secondary overlay to simulate "data flow" glowing
            gsap.to('.pulse-layer', {
                opacity: 0.6,
                ease: 'sine.inOut',
                duration: 3,
                yoyo: true,
                repeat: -1
            });
        }, bgRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={bgRef} className="absolute inset-0 z-0 overflow-hidden bg-background pointer-events-none">
            {/* The primary moving image layer */}
            <div
                className="animated-bg-layer absolute inset-[-50%] w-[200%] h-[200%] opacity-40 mix-blend-screen"
                style={{
                    backgroundImage: 'url(/portrait-bg.jpg)',
                    backgroundSize: '800px auto', // Scale it up so details are visible but tileable
                    backgroundRepeat: 'repeat',
                }}
            ></div>

            {/* A secondary delayed moving layer for depth */}
            <div
                className="animated-bg-layer absolute inset-[-50%] w-[200%] h-[200%] opacity-20 mix-blend-color-dodge pulse-layer transform scale-125 rotate-2"
                style={{
                    backgroundImage: 'url(/portrait-bg.jpg)',
                    backgroundSize: '1200px auto',
                    backgroundRepeat: 'repeat',
                }}
            ></div>

            {/* Heavy Vignette gradient to blend it perfectly into the dark website */}
            <div className="absolute inset-0 bg-background/60"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_var(--tw-colors-background)_80%)]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/50"></div>
        </div>
    );
}
