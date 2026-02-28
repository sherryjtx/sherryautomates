import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StaggerText from './StaggerText';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const containerRef = useRef(null);
    const bgRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax Background
            gsap.to(bgRef.current, {
                yPercent: 20,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });

            // Text Reveal
            gsap.from('.philosophy-text', {
                scrollTrigger: {
                    trigger: '.philosophy-text',
                    start: 'top 70%',
                },
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out'
            });

            gsap.from('.stat-box', {
                scrollTrigger: {
                    trigger: '.stat-box',
                    start: 'top 80%',
                },
                y: 50,
                scale: 0.95,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });

            gsap.from('.stat-number-val', {
                scrollTrigger: {
                    trigger: '.stat-box',
                    start: 'top 75%',
                },
                textContent: 0,
                duration: 2.5,
                ease: 'power3.out',
                snap: { textContent: 1 },
                delay: 0.2
            });

            gsap.from('.philosophy-guarantee', {
                scrollTrigger: {
                    trigger: '.philosophy-guarantee',
                    start: 'top 80%',
                },
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                delay: 0.3
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="philosophy" className="relative w-full min-h-[60vh] md:min-h-[70vh] flex items-center justify-center pt-8 pb-20 md:pb-32 px-4 md:px-16 overflow-hidden bg-background z-10">
            {/* Background Texture Overlay */}
            <div
                ref={bgRef}
                className="absolute inset-0 z-0 opacity-10 mix-blend-screen pointer-events-none filter sepia hue-rotate-[320deg] saturate-[200%]"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></div>

            <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center mt-8 md:mt-20">

                <h2 className="heading-hover philosophy-text font-heading font-black text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.1] text-text uppercase tracking-tighter mix-blend-difference mb-4">
                    <StaggerText>The </StaggerText><span className="text-primary italic font-drama drop-shadow-[0_0_30px_rgba(220,20,60,0.5)] px-2">Data</span><StaggerText> Doesn't Lie.</StaggerText>
                </h2>

                {/* The 391% Stat Box */}
                <div className="stat-box w-full max-w-4xl mx-auto my-8 md:my-16 p-6 md:p-12 rounded-[2rem] bg-surface/30 border border-surface relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                        <div className="text-center md:text-left w-full md:w-3/5">
                            <span className="font-mono text-xs text-primary mb-4 block uppercase tracking-widest">A Study Shows</span>
                            <h3 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-text leading-tight">
                                Contacting a lead within the first <span className="text-primary italic font-drama">5 minutes</span> increases conversion rates by:
                            </h3>
                        </div>

                        <div className="w-full md:w-2/5 flex justify-center md:justify-end">
                            <div className="stat-number font-heading font-black text-6xl sm:text-8xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-[0_0_40px_rgba(220,20,60,0.4)] flex items-end">
                                <span className="stat-number-val">391</span><span className="text-primary text-4xl sm:text-6xl md:text-7xl">%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Guarantee Box */}
                <div className="philosophy-guarantee w-full max-w-3xl mt-6 md:mt-8 p-6 md:p-12 rounded-3xl bg-[#0A0A0A] border border-primary/20 relative shadow-[0_0_40px_rgba(220,20,60,0.15)] group hover:border-primary/50 transition-colors">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary px-6 py-1.5 rounded-full shadow-[0_0_20px_rgba(220,20,60,0.5)]">
                        <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-white font-bold whitespace-nowrap">Our Performance Guarantee</span>
                    </div>
                    <p className="font-body text-base sm:text-xl md:text-2xl text-text/80 leading-relaxed italic mt-4">
                        "If you follow our Monday Kickoff protocol and we don't <strong className="text-white font-heading font-bold not-italic">increase your conversion rate</strong> and book at least <strong className="text-white font-heading font-bold not-italic">10 qualified meetings</strong> in your first 30 days, we'll work with you 1-on-1 and continue to <strong className="text-primary font-heading font-bold not-italic">run your system for free</strong> until we do."
                    </p>
                </div>

            </div>
        </section>
    );
}
