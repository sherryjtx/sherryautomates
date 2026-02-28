import { useState, useEffect } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="absolute top-0 left-0 w-full z-50 pt-4 pb-4 md:pt-6 md:pb-6">
            <div className="max-w-[1400px] w-full mx-auto px-4 md:px-12 flex items-center justify-between">

                {/* Left Side: Logo */}
                <div className="flex items-center justify-start cursor-pointer transition-transform hover:scale-[1.02]">
                    <img
                        src="/logo-transparent.png"
                        alt="Sherry Automates Logo"
                        className="h-8 md:h-14 w-auto object-contain mix-blend-screen"
                    />
                </div>

                {/* Center: Badge (Desktop) */}
                <div className="hidden md:flex justify-center">
                    <div className="flex items-center gap-2.5 px-6 py-3 rounded-full border border-surface bg-background/50 backdrop-blur-sm cursor-default">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(220,20,60,0.8)] animate-pulse"></div>
                        <span className="text-[14px] font-mono text-text/90 uppercase tracking-[0.2em] mt-0.5">Stop losing hot leads.</span>
                    </div>
                </div>

                {/* Right Side: Email (Desktop) */}
                <div className="hidden md:flex items-center justify-end gap-6">
                    <a
                        href="mailto:sherry@sherryautomates.com"
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text/60 hover:text-primary transition-colors cursor-pointer"
                    >
                        <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        sherry@sherryautomates.com
                    </a>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2 z-50"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            <div className={`md:hidden overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${menuOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-4 pt-4 pb-6 flex flex-col gap-4 bg-background/90 backdrop-blur-xl border-t border-surface/30 mt-4">
                    <a
                        href="mailto:sherry@sherryautomates.com"
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text/60 hover:text-primary transition-colors"
                    >
                        <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        sherry@sherryautomates.com
                    </a>
                    <button
                        onClick={() => { document.getElementById('discovery').scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); }}
                        className="magnetic-btn bg-primary text-white font-heading font-semibold px-6 py-3 rounded-full text-sm text-center"
                    >
                        Book a Discovery Call
                    </button>
                </div>
            </div>
        </nav>
    );
}
