import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StaggerText from './StaggerText';

gsap.registerPlugin(ScrollTrigger);

export default function Vsl() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from('.vsl-container', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                },
                y: 60,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="vsl" className="w-full py-16 md:py-24 px-4 md:px-16 bg-background relative z-10 border-t border-surface/30">
            <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
                <h2 className="heading-hover font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter text-text leading-[1.1] uppercase mb-6 md:mb-8">
                    <StaggerText>Stop Losing Leads to </StaggerText><br className="hidden md:block" />
                    <span className="text-primary italic font-drama drop-shadow-[0_0_30px_rgba(220,20,60,0.5)] px-1 md:px-2">Human Delays.</span>
                </h2>
                <p className="font-body text-text/60 text-base md:text-lg mb-8 md:mb-12 max-w-2xl">
                    Watch how the Speed-to-Lead System contacts inbound leads instantly, eliminating management exhaustion and securing appointments while their intent is highest.
                </p>

                {/* Video Placeholder Container */}
                <div className="vsl-container w-full aspect-video bg-surface/30 border border-surface rounded-[1.5rem] md:rounded-[2rem] overflow-hidden relative flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] group cursor-pointer hover:border-primary/50 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent z-0"></div>

                    {/* Play Button Mockup */}
                    <div className="relative z-10 w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center backdrop-blur-md border border-primary/30 group-hover:scale-110 transition-transform duration-500">
                        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-[0_0_30px_rgba(220,20,60,0.6)]">
                            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    </div>

                    <div className="absolute bottom-6 left-6 z-10 text-left">
                        <span className="font-mono text-xs text-primary/80 tracking-widest uppercase mb-1 block">Video Sales Letter</span>
                        <span className="font-heading text-lg font-bold text-text/50">Video Placeholder - Ready for Upload</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
