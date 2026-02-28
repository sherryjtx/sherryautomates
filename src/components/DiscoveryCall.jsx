import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StaggerText from './StaggerText';

gsap.registerPlugin(ScrollTrigger);

const DISCOVERY_ITEMS = [
    {
        title: "Live System Audit",
        desc: "We identify the bottlenecks in your business by examining test data and live lead-flow analytics."
    },
    {
        title: "The Bottleneck Test",
        desc: "We run a live test by filling out your form and timing exactly how long it takes your team to manually call back."
    },
    {
        title: "Custom Strategy",
        desc: "We map out an automated 15-second response strategy customized specifically for your agency."
    }
];

export default function DiscoveryCall() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from('.discovery-card', {
                scrollTrigger: {
                    trigger: '.discovery-cards-container',
                    start: 'top 80%',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out'
            });

            // We can safely remove the initInlineWidget part here, since the script tag handles it.
        }, containerRef);
        return () => ctx.revert();
    }, []);

    // Load Calendly script dynamically on component mount to fix blank iframe issue in React
    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://assets.calendly.com/assets/external/widget.js";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            // Clean up the script when the component unmounts
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        };
    }, []);

    return (
        <section ref={containerRef} id="discovery" className="w-full py-20 md:py-32 px-4 md:px-16 bg-surface/20 border-t border-b border-surface/50 relative">
            <div className="max-w-6xl mx-auto flex flex-col items-center">

                {/* Booking Section Header */}
                <h2 className="heading-hover font-heading font-black text-3xl sm:text-4xl md:text-6xl text-center mb-6 tracking-tight">
                    <StaggerText>Book A </StaggerText><br className="md:hidden" /><span className="text-primary italic font-drama">Discovery Call.</span>
                </h2>

                <p className="font-body text-lg text-text/60 text-center max-w-2xl mb-12">
                    Select a time below to schedule your consultation.
                </p>

                {/* Calendly Inline Widget (Raw HTML structure) */}
                <div className="w-full max-w-4xl mx-auto bg-[#0A0A0A] rounded-2xl md:rounded-3xl overflow-hidden border border-surface/50 shadow-[0_0_40px_rgba(220,20,60,0.1)] mb-20 md:mb-32">
                    <div id="calendly-embed" className="calendly-inline-widget w-full" data-url="https://calendly.com/sherry-sherryautomates/30min?hide_gdpr_banner=1&background_color=1a1a1a&text_color=ffffff&primary_color=dc143c" style={{ minWidth: '300px', height: typeof window !== 'undefined' && window.innerWidth < 768 ? '550px' : '700px' }}></div>
                </div>

                {/* What Happens Section */}
                <div className="discovery-cards-container w-full flex flex-col items-center pt-12 md:pt-16 border-t border-surface/50">
                    <h2 className="heading-hover font-heading font-black text-2xl sm:text-3xl md:text-5xl text-center mb-6 tracking-tight">
                        <StaggerText>What Happens On The </StaggerText><br className="md:hidden" /><span className="text-primary italic font-drama">Call?</span>
                    </h2>

                    <p className="font-body text-base md:text-lg text-text/60 text-center max-w-2xl mb-10 md:mb-16">
                        This isn't a high-pressure sales pitch. It's a 30-minute technical teardown to see if the Speed-to-Lead system can actually scale your agency.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full">
                        {DISCOVERY_ITEMS.map((item, i) => (
                            <div key={i} className="discovery-card bg-background border border-surface rounded-2xl md:rounded-3xl p-6 md:p-8 hover:border-primary/50 transition-colors group">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary font-mono text-xl border border-primary/20 group-hover:bg-primary group-hover:text-background transition-colors">
                                    0{i + 1}
                                </div>
                                <h3 className="font-heading font-bold text-xl mb-3 text-text">{item.title}</h3>
                                <p className="font-body text-text/60 leading-relaxed text-sm md:text-base">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
