import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import NeuralWeave from './NeuralWeave';

export default function Hero() {
    const heroRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.hero-title-1',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
            );
            gsap.fromTo('.hero-title-2',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 }
            );
            gsap.fromTo('.hero-desc',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.6, stagger: 0.1 }
            );
            gsap.fromTo('.hero-cta',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.8 }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="relative min-h-[90dvh] bg-background flex items-center justify-center overflow-hidden pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-6">


            <NeuralWeave />

            {/* Content Container (Centered) */}
            <div className="relative z-10 max-w-4xl flex flex-col items-center text-center mt-12 md:mt-32 pointer-events-none">

                {/* Badge removed as requested to push focus to the new subheadline layout */}

                <h1 className="hero-title-1 opacity-0 font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter text-text leading-[1.1] uppercase mb-6 md:mb-8">
                    We implement <span className="text-primary italic font-drama drop-shadow-[0_0_30px_rgba(220,20,60,0.3)] px-1">Speed-to-Lead</span><br className="hidden md:block" /> AI systems into your business.
                </h1>

                <p className="hero-desc opacity-0 font-heading font-semibold text-base sm:text-xl md:text-2xl text-text/80 mb-8 md:mb-12 max-w-2xl leading-relaxed px-2">
                    Designed exclusively for Marketing & Creative Agencies.<br className="hidden md:block" /> Instant 15-second response, automated qualification, and hands-free booking.
                </p>

                <div className="hero-cta opacity-0 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 items-center pointer-events-auto relative w-full sm:w-auto px-4 sm:px-0">
                    <button onClick={() => document.getElementById('discovery').scrollIntoView({ behavior: 'smooth' })} className="magnetic-btn bg-primary text-text font-heading font-semibold px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg hover:bg-accent hover:shadow-[0_0_40px_rgba(220,20,60,0.5)] transition-all flex items-center gap-2 w-full sm:w-auto justify-center">
                        Book a Discovery Call
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                    <button onClick={() => document.getElementById('vsl').scrollIntoView({ behavior: 'smooth' })} className="px-8 md:px-10 py-4 md:py-5 bg-white text-black font-heading font-bold rounded-full transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] relative z-10 w-full sm:w-auto">
                        Watch Demo
                    </button>
                </div>
            </div>

        </section>
    );
}
