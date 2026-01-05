import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function Home() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-10 animate-fade-in text-center lg:text-left">
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
                            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                            <span className="text-xs font-bold tracking-widest text-white/60 uppercase">Nueva era de empleabilidad</span>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-6xl sm:text-7xl xl:text-8xl font-black tracking-tight leading-[0.9]">
                                <span className="premium-gradient-text">Encuentra tu</span><br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 animate-gradient">Lugar Ideal</span>
                            </h1>
                            <p className="text-lg md:text-xl text-white/50 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                                Conectamos el talento técnico más brillante con las empresas tecnológicas que están definiendo el futuro. Simple, elegante y efectivo.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                            <Link to="/vacancies">
                                <Button size="lg" className="px-10 py-5 group">
                                    Explorar Vacantes
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Button>
                            </Link>
                            <Link to="/register">
                                <Button size="lg" variant="secondary" className="px-10 py-5">
                                    Registrarse
                                </Button>
                            </Link>
                        </div>

                        <div className="pt-10 space-y-6">
                            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 text-center lg:text-left">Confían en nosotros</p>
                            <div className="flex flex-wrap gap-8 items-center justify-center lg:justify-start opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                                <span className="text-xl font-black tracking-tighter text-white">TECH<span className="text-blue-500">CORP</span></span>
                                <span className="text-xl font-black tracking-tighter text-white">RIWI<span className="text-purple-500">JOBS</span></span>
                                <span className="text-xl font-black tracking-tighter text-white">FUTURE<span className="text-indigo-500">MIND</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="relative animate-fade-in-up [animation-delay:200ms] hidden lg:block">
                        <div className="relative z-10 p-4 bg-white/[0.02] backdrop-blur-3xl rounded-[40px] border border-white/10 shadow-2xl ring-1 ring-white/10">
                            <div className="bg-slate-950/80 rounded-[32px] overflow-hidden border border-white/5">
                                <div className="h-10 bg-white/5 flex items-center px-6 gap-2 border-bottom border-white/5">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/30"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/30"></div>
                                    </div>
                                    <div className="mx-auto w-1/2 h-5 bg-white/5 rounded-full"></div>
                                </div>
                                <div className="p-8 space-y-6">
                                    <div className="flex justify-between items-center">
                                        <div className="w-24 h-6 bg-blue-500/20 rounded-full"></div>
                                        <div className="w-32 h-10 bg-white/5 rounded-2xl"></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-32 bg-white/[0.03] rounded-3xl border border-white/5 flex flex-col p-4 justify-end">
                                            <div className="w-12 h-2 bg-blue-500/40 rounded-full mb-2"></div>
                                            <div className="w-20 h-4 bg-white/10 rounded-full"></div>
                                        </div>
                                        <div className="h-32 bg-white/[0.03] rounded-3xl border border-white/5 flex flex-col p-4 justify-end">
                                            <div className="w-12 h-2 bg-purple-500/40 rounded-full mb-2"></div>
                                            <div className="w-20 h-4 bg-white/10 rounded-full"></div>
                                        </div>
                                    </div>
                                    <div className="h-px bg-white/5"></div>
                                    <div className="flex justify-between">
                                        <div className="w-20 h-8 bg-blue-500/10 rounded-xl"></div>
                                        <div className="w-20 h-8 bg-white/5 rounded-xl"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500/20 rounded-3xl blur-2xl animate-pulse"></div>
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl animate-pulse [animation-delay:1s]"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
