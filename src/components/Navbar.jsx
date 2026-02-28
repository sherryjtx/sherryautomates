import { useState, useEffect } from "react";

export default function Navbar() {
    return (
        <nav className="absolute top-0 left-0 w-full z-50 pt-6 pb-6">
            <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 grid grid-cols-3 items-center">

                {/* Left Side: Logo */}
                <div className="flex items-center justify-start cursor-pointer transition-transform hover:scale-[1.02]">
                    <img
                        src="/logo-transparent.png"
                        alt="Sherry Automates Logo"
                        className="h-10 md:h-14 w-auto object-contain mix-blend-screen"
                    />
                </div>

                {/* Center: Badge */}
                <div className="hidden md:flex justify-center">
                    <div className="flex items-center gap-2.5 px-6 py-3 rounded-full border border-surface bg-background/50 backdrop-blur-sm cursor-default">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(220,20,60,0.8)] animate-pulse"></div>
                        <span className="text-[14px] font-mono text-text/90 uppercase tracking-[0.2em] mt-0.5">Stop losing hot leads.</span>
                    </div>
                </div>

                {/* Right Side: Email */}
                <div className="flex items-center justify-end gap-6">
                    <a
                        href="mailto:sherry@sherryautomates.com"
                        className="hidden md:flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text/60 hover:text-primary transition-colors cursor-pointer"
                    >
                        <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        sherry@sherryautomates.com
                    </a>
                </div>

            </div>
        </nav>
    );
}
