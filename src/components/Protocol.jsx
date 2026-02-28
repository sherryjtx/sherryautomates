import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StaggerText from './StaggerText';

gsap.registerPlugin(ScrollTrigger);

const PROTOCOL_STEPS = [
    {
        num: "01",
        title: "Instant Lead Contact",
        desc: "The second a new lead opts in, the AI calls them. Reaching prospects within 15 seconds guarantees you connect while their interest is at its absolute peak.",
        AnimComponent: MotifAnimation
    },
    {
        num: "02",
        title: "Smart Qualification",
        desc: "The AI acts as a ruthless filter. It asks the tough qualifying questions so you only spend your time talking to leads who actually have the budget and need.",
        AnimComponent: LaserScanAnimation
    },
    {
        num: "03",
        title: "Frictionless Booking",
        desc: "Once qualified, the AI finds an open slot on your calendar and locks in the appointment. All call notes are instantly saved to your CRM.",
        AnimComponent: WaveformAnimation
    },
    {
        num: "04",
        title: "Show-Up Guarantee",
        desc: "The AI runs an automated sequence of text and email reminders leading up to the call, ensuring your prospect actually shows up.",
        AnimComponent: CadenceAnimation
    }
];

export default function Protocol() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');

            cards.forEach((card, i) => {
                if (i < cards.length - 1) {
                    gsap.to(card, {
                        scrollTrigger: {
                            trigger: cards[i + 1],
                            start: "top center",
                            end: "top top",
                            scrub: true,
                        },
                        scale: 0.9,
                        filter: "blur(5px)",
                        opacity: 0.5,
                        y: -50
                    });
                }
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="protocol" className="w-full bg-background relative pb-0">
            <div className="pt-20 md:pt-32 pb-4 px-4 md:px-16 max-w-7xl mx-auto flex justify-between items-end">
                <h2 className="heading-hover font-heading font-black text-4xl md:text-5xl lg:text-7xl tracking-tighter uppercase"><StaggerText>How The System</StaggerText><br /><span className="text-primary italic font-drama">Works.</span></h2>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 md:px-16" style={{ minHeight: `${PROTOCOL_STEPS.length * 70}vh` }}>
                {PROTOCOL_STEPS.map((step, i) => (
                    <div
                        key={i}
                        className="protocol-card sticky top-20 md:top-32 w-full min-h-[80vh] md:h-[70vh] rounded-[2rem] md:rounded-[3rem] bg-surface flex flex-col md:flex-row overflow-hidden border border-surface shadow-[0_-20px_40px_rgba(0,0,0,0.5)] mb-8"
                    >
                        {/* Visual Side */}
                        <div className="w-full md:w-1/2 h-48 sm:h-64 md:h-full bg-black relative flex items-center justify-center border-b md:border-b-0 md:border-r border-surface">
                            <step.AnimComponent />
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 flex-1 md:h-full p-6 sm:p-8 md:p-20 flex flex-col justify-center">
                            <span className="font-mono text-primary text-base md:text-xl mb-3 md:mb-6">Phase {step.num}</span>
                            <h3 className="font-heading font-bold text-2xl sm:text-3xl md:text-5xl mb-3 md:mb-6">{step.title}</h3>
                            <p className="font-body text-text/60 text-base md:text-xl leading-relaxed">{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// SVG Animation Components

function MotifAnimation() {
    const ref = useRef(null);
    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to('.gear-outer', { rotation: 360, duration: 20, repeat: -1, ease: 'none', transformOrigin: 'center' });
            gsap.to('.gear-inner', { rotation: -360, duration: 15, repeat: -1, ease: 'none', transformOrigin: 'center' });
        }, ref);
        return () => ctx.revert();
    }, []);
    return (
        <svg ref={ref} className="w-48 h-48 opacity-80" viewBox="0 0 100 100">
            <circle className="gear-outer" cx="50" cy="50" r="40" fill="none" stroke="#DC143C" strokeWidth="1" strokeDasharray="4 4" />
            <circle className="gear-inner" cx="50" cy="50" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="10 5" />
            <circle cx="50" cy="50" r="5" fill="#DC143C" />
        </svg>
    );
}

function LaserScanAnimation() {
    const ref = useRef(null);
    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to('.laser-line', { y: 100, duration: 2, repeat: -1, ease: 'linear', yoyo: true });
            gsap.to('.dot', {
                opacity: 1, stagger: 0.1, duration: 0.2, yoyo: true, repeat: -1,
                ease: 'power1.inOut'
            });
        }, ref);
        return () => ctx.revert();
    }, []);
    return (
        <div ref={ref} className="relative w-64 h-64 border border-surface/50 rounded-lg overflow-hidden bg-[#0A0A0A]">
            <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-1 p-2">
                {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} className="dot bg-primary/20 rounded-sm opacity-20"></div>
                ))}
            </div>
            <div className="laser-line absolute top-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_15px_rgba(220,20,60,1)]"></div>
        </div>
    );
}

function WaveformAnimation() {
    const ref = useRef(null);
    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.wave-path',
                { strokeDashoffset: 1000 },
                { strokeDashoffset: 0, duration: 2, repeat: -1, ease: 'linear' }
            );
            gsap.to('.pulse-dot', { scale: 1.5, opacity: 0, duration: 1, repeat: -1, ease: 'power2.out' });
        }, ref);
        return () => ctx.revert();
    }, []);
    return (
        <svg ref={ref} className="w-full h-32 px-10" viewBox="0 0 400 100" preserveAspectRatio="none">
            <path className="wave-path" d="M0,50 L100,50 L120,20 L140,80 L160,50 L400,50" fill="none" stroke="#DC143C" strokeWidth="3" strokeDasharray="1000" />
            <circle className="pulse-dot" cx="140" cy="80" r="6" fill="#DC143C" />
            <circle cx="140" cy="80" r="4" fill="#FFFFFF" />
        </svg>
    );
}

function CadenceAnimation() {
    const ref = useRef(null);
    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.pulse-ring',
                { scale: 0.8, opacity: 1, borderWidth: 4 },
                { scale: 3.5, opacity: 0, borderWidth: 0, duration: 2, repeat: -1, ease: 'power2.out', transformOrigin: 'center center' }
            );

            gsap.to('.pulse-core', {
                scale: 1.15,
                duration: 1,
                yoyo: true,
                repeat: -1,
                ease: 'power1.inOut',
                transformOrigin: 'center center'
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={ref} className="cadence-container relative w-full h-full min-h-[250px] md:min-h-full flex items-center justify-center bg-[#050505] overflow-hidden">
            <div className="relative flex items-center justify-center w-48 h-48">
                {/* The expanding ring in the background */}
                <div className="pulse-ring absolute w-16 h-16 rounded-full border-solid border-primary"></div>

                {/* The solid core in the foreground */}
                <div className="pulse-core absolute z-10 w-12 h-12 rounded-full bg-primary shadow-[0_0_25px_rgba(220,20,60,0.8)]"></div>
            </div>
        </div>
    );
}
