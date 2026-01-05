export default function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-white/5 relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center">
                    <div className="w-8 h-8 premium-accent-gradient rounded-xl flex items-center justify-center mr-3">
                        <span className="text-white font-black text-sm">R</span>
                    </div>
                    <span className="text-sm font-black tracking-tighter text-white opacity-40">
                        RiwiJobs Employability
                    </span>
                </div>

                <div className="flex gap-8">
                    <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white/60 transition-colors">Términos</a>
                    <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white/60 transition-colors">Privacidad</a>
                    <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white/60 transition-colors">Soporte</a>
                </div>

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/10">
                    &copy; 2026 RiwiJobs. Hecho con pasión por el código.
                </p>
            </div>
        </footer>
    );
}
