import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StaggerText from './StaggerText';

gsap.registerPlugin(ScrollTrigger);

const SHUFFLER_ITEMS = [
    "New Lead: John Doe (Opt-In)",
    "Initiating Voice Agent...",
    "Call Connected in 12s",
];

export default function Features() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.feature-card', {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
                y: 60,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out'
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="features" className="py-16 md:py-24 px-4 md:px-16 w-full max-w-7xl mx-auto">
            <div className="mb-20">
                <h2 className="heading-hover font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4"><StaggerText>Done-For-You Infrastructure.</StaggerText></h2>
                <p className="font-body text-text/60 max-w-xl text-lg">Stop letting high-value deals slip through the cracks. Our end-to-end AI infrastructure captures, qualifies, and books leads while you sleep.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                <DiagnosticShuffler />
                <TelemetryTypewriter />
                <CursorProtocolScheduler />
            </div>
        </section>
    );
}

// Card 1: Diagnostic Shuffler
function DiagnosticShuffler() {
    const [items, setItems] = useState([
        { id: 1, text: "New Lead: John Doe (Opt-In)", status: "active" },
        { id: 2, text: "Dialing +1 (555) 0192...", status: "pending" },
        { id: 3, text: "Voice Agent Connected in 12s.", status: "success" }
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setItems(prev => {
                const newArr = [...prev];
                const last = newArr.pop();
                newArr.unshift(last);
                return newArr;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="feature-card bg-surface/40 border border-surface rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col h-[350px] md:h-[400px] hover:border-surface/80 transition-colors group">
            <div className="flex-1 relative perspective-1000 flex items-center justify-center">
                {items.map((item, i) => (
                    <div
                        key={item.id}
                        className="absolute w-full max-w-[240px] bg-background border border-surface p-4 rounded-xl shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex items-center gap-3"
                        style={{
                            transform: `translateY(${i * 15}px) scale(${1 - i * 0.05})`,
                            opacity: 1 - i * 0.3,
                            zIndex: 10 - i
                        }}
                    >
                        <div className={`w-2 h-2 rounded-full ${item.status === 'success' ? 'bg-green-500' : item.status === 'active' ? 'bg-primary animate-pulse' : 'bg-surface'}`}></div>
                        <span className="font-mono text-sm text-text whitespace-nowrap overflow-hidden text-ellipsis">{item.text}</span>
                    </div>
                ))}
            </div>
            <div className="mt-8">
                <h3 className="font-heading font-bold text-xl mb-2 text-text group-hover:text-primary transition-colors">Instant 15-Second Response</h3>
                <p className="font-body text-sm text-text/60">The moment a lead opts in from any source, the AI triggers a voice call within 15 seconds. Reach prospects while their interest is at peak excitation.</p>
            </div>
        </div>
    );
}

// Card 2: AI Radar Target Lock
function TelemetryTypewriter() {
    const radarRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1 });

            // Rotating outer ring
            gsap.to('.radar-ring-1', {
                rotation: 360,
                duration: 8,
                ease: 'none',
                repeat: -1,
                transformOrigin: 'center center'
            });

            // Counter-rotating inner ring
            gsap.to('.radar-ring-2', {
                rotation: -360,
                duration: 12,
                ease: 'none',
                repeat: -1,
                transformOrigin: 'center center'
            });

            // Scanning sweep line
            gsap.to('.radar-sweep', {
                rotation: 360,
                duration: 3,
                ease: 'none',
                repeat: -1,
                transformOrigin: 'bottom center'
            });

            // Target lock sequence
            tl.set('.target-reticle', { scale: 1.5, opacity: 0 })
                .set('.data-node', { opacity: 0, scale: 0 })

                // Scan
                .to({}, { duration: 1.5 })

                // Detect
                .to('.data-node', { opacity: 1, scale: 1, duration: 0.3, stagger: 0.1, ease: 'back.out(1.7)' })

                // Lock on
                .to('.target-reticle', { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' })
                .to('.target-reticle', { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 })
                .to('.target-reticle path', { stroke: '#DC143C', duration: 0.2 }, "-=0.2") // Turns red on lock

                // Hold lock
                .to({}, { duration: 1.5 })

                // Fade out / Reset
                .to('.target-reticle, .data-node', { opacity: 0, duration: 0.4 })
                .set('.target-reticle path', { stroke: '#ffffff' });

        }, radarRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={radarRef} className="feature-card bg-surface/40 border border-surface rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col h-[350px] md:h-[400px] hover:border-surface/80 transition-colors group">
            <div className="flex-1 relative bg-[#050505] rounded-xl border border-surface/50 overflow-hidden shadow-inner flex items-center justify-center">

                {/* Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                <div className="relative w-40 h-40 flex items-center justify-center">
                    {/* Ring 1 (Dashed) */}
                    <svg className="radar-ring-1 absolute inset-0 w-full h-full text-primary/30" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4">
                        <circle cx="50" cy="50" r="48" />
                    </svg>

                    {/* Ring 2 (Solid, inner) */}
                    <svg className="radar-ring-2 absolute inset-2 w-36 h-36 text-primary/10" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 20">
                        <circle cx="50" cy="50" r="40" />
                    </svg>

                    {/* Radar Sweep */}
                    <div className="absolute top-0 left-1/2 w-0.5 h-1/2 bg-gradient-to-b from-primary to-transparent radar-sweep origin-bottom opacity-50 shadow-[0_0_15px_rgba(220,20,60,0.8)]"></div>

                    {/* Floating Data Nodes */}
                    <div className="absolute inset-0">
                        <div className="data-node absolute top-[20%] left-[30%] w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_white]"></div>
                        <div className="data-node absolute top-[60%] left-[70%] w-1 h-1 bg-white/50 rounded-full"></div>
                        <div className="data-node absolute top-[75%] left-[25%] w-1.5 h-1.5 bg-white/80 rounded-full shadow-[0_0_8px_white]"></div>
                    </div>

                    {/* Active Target Reticle */}
                    <svg className="target-reticle absolute w-12 h-12 z-10 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" viewBox="0 0 100 100" fill="none">
                        <path d="M10,30 L10,10 L30,10" stroke="white" strokeWidth="4" fill="none" />
                        <path d="M70,10 L90,10 L90,30" stroke="white" strokeWidth="4" fill="none" />
                        <path d="M90,70 L90,90 L70,90" stroke="white" strokeWidth="4" fill="none" />
                        <path d="M30,90 L10,90 L10,70" stroke="white" strokeWidth="4" fill="none" />
                        <circle cx="50" cy="50" r="4" fill="white" className="animate-pulse" />
                    </svg>
                </div>

            </div>
            <div className="mt-8">
                <h3 className="font-heading font-bold text-xl mb-2 text-text group-hover:text-primary transition-colors">Automated Lead Qualification</h3>
                <p className="font-body text-sm text-text/60">Never waste time on bad fits again. The AI asks the right questions to ensure every booked meeting matches your ideal client profile.</p>
            </div>
        </div>
    );
}

// Card 3: Cursor Protocol Scheduler
function CursorProtocolScheduler() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            tl.set('.cursor-svg', { left: '10%', top: '150%', opacity: 0, x: -12, y: -12 })
                .set('.day-cell', { backgroundColor: 'transparent', scale: 1 })
                .set('.save-btn', { scale: 1 })

                // Enter
                .to('.cursor-svg', { opacity: 1, duration: 0.3 })
                // Move to 'W' cell (50% horizontal center of 3rd col, slight top offset)
                .to('.cursor-svg', { left: '50%', top: '25px', duration: 1, ease: 'power2.inOut' })

                // Click day cell
                .to('.cursor-svg', { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
                .to('.day-cell.target-day', { backgroundColor: '#DC143C', color: '#FFF', duration: 0.2 }, "-=0.2")

                // Move to save button
                .to('.cursor-svg', { left: '85%', top: '80px', duration: 0.8, ease: 'power2.inOut', delay: 0.2 })

                // Click save
                .to('.cursor-svg', { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
                .to('.save-btn', { scale: 0.95, backgroundColor: '#DC143C', color: '#FFF', duration: 0.1, yoyo: true, repeat: 1 }, "-=0.2")

                // Fade out
                .to('.cursor-svg', { opacity: 0, duration: 0.3, delay: 0.3 })
                // Reset colors to loop cleanly
                .set('.day-cell.target-day', { backgroundColor: 'transparent', color: 'inherit', delay: 0.2 });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="feature-card bg-surface/40 border border-surface rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col h-[350px] md:h-[400px] hover:border-surface/80 transition-colors group">
            <div className="flex-1 relative flex items-center justify-center bg-background rounded-xl border border-surface/50 p-6 overflow-hidden">

                {/* Calendar Grid */}
                <div className="w-full relative z-0">
                    <div className="grid grid-cols-5 gap-2 mb-4">
                        {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
                            <div key={i} className={`day-cell flex items-center justify-center aspect-square rounded-md border border-surface/50 font-mono text-xs text-text/50 ${i === 2 ? 'target-day' : ''}`}>
                                {d}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-end mt-4">
                        <div className="save-btn bg-surface px-4 py-1.5 rounded text-xs font-mono text-text/80">Sync Pipeline</div>
                    </div>

                    {/* Cursor SVG */}
                    <svg className="cursor-svg absolute w-6 h-6 z-10 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] origin-top-left" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="1">
                        <path d="M4 2l6 18 3-7 5 6 2-2-5-6 7-2z" />
                    </svg>
                </div>

            </div>
            <div className="mt-8">
                <h3 className="font-heading font-bold text-xl mb-2 text-text group-hover:text-primary transition-colors">Autonomous Booking & Pipeline Sync</h3>
                <p className="font-body text-sm text-text/60">The AI identifies open slots in your calendar and secures the appointment on the spot while syncing directly to your CRM.</p>
            </div>
        </div>
    );
}
