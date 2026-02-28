export default function Footer() {
    return (
        <footer className="w-full bg-[#0A0A0A] rounded-t-[2rem] md:rounded-t-[4rem] pt-16 md:pt-24 pb-8 px-4 md:px-16 mt-[-4rem] relative z-20 border-t border-surface shadow-[0_-10px_40px_rgba(0,0,0,0.8)]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">

                {/* Brand & System Status */}
                <div className="md:col-span-2 flex flex-col gap-6">
                    <div className="flex items-center justify-start">
                        <img
                            src="/logo-transparent.png"
                            alt="Sherry Automates Logo"
                            className="h-10 md:h-12 w-auto object-contain mix-blend-screen"
                        />
                    </div>
                    <p className="font-body text-text/60 max-w-sm leading-relaxed">
                        The ultimate speed-to-lead AI infrastructure for marketing and creative agencies.
                    </p>

                    <div className="mt-4 flex items-center gap-3 bg-surface/30 border border-surface w-fit px-4 py-2 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                        <span className="font-mono text-xs text-text/80 tracking-widest uppercase">System Operational</span>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex flex-col gap-4">
                    <h4 className="font-heading font-bold text-white mb-2">Platform</h4>
                    <a href="#features" className="font-body text-text/60 hover:text-white transition-colors">Features</a>
                    <a href="#philosophy" className="font-body text-text/60 hover:text-white transition-colors">Philosophy</a>
                    <a href="#protocol" className="font-body text-text/60 hover:text-white transition-colors">Protocol</a>
                </div>

                {/* Legal & Social */}
                <div className="flex flex-col gap-4">
                    <h4 className="font-heading font-bold text-white mb-2">Connect</h4>
                    <a href="#" className="font-body text-text/60 hover:text-white transition-colors">Book a Discovery Call</a>
                    <a href="https://www.linkedin.com/in/sheharyar-abid-7a41281a4/" target="_blank" rel="noopener noreferrer" className="font-body text-text/60 hover:text-white transition-colors">LinkedIn</a>
                    <a href="https://www.instagram.com/sherryautomates/?hl=en" target="_blank" rel="noopener noreferrer" className="font-body text-text/60 hover:text-white transition-colors">Instagram</a>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-surface/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="font-body text-xs text-text/40">
                    © {new Date().getFullYear()} Sherry Automates. All rights reserved.
                </p>
                <div className="flex gap-6">
                    <a href="#" className="font-body text-xs text-text/40 hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="font-body text-xs text-text/40 hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
