import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Hide auth buttons on login/register pages
    const hideAuthButtons = ['/login', '/register'].includes(location.pathname);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center bg-transparent backdrop-blur-xl border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 w-full flex justify-between items-center">
                <Link to="/" className="flex items-center group">
                    <div className="w-10 h-10 premium-accent-gradient rounded-2xl flex items-center justify-center mr-3 shadow-lg shadow-blue-500/20 transition-transform group-hover:rotate-12">
                        <span className="text-white font-black text-xl">R</span>
                    </div>
                    <span className="text-xl font-black tracking-tighter premium-gradient-text">
                        RiwiJobs <span className="text-blue-500">.</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-10">
                    <Link to="/vacancies" className="text-sm font-bold text-white/60 hover:text-white transition-colors tracking-tight">Vacantes</Link>
                    <Link to="/interviews" className="text-sm font-bold text-white/60 hover:text-white transition-colors tracking-tight">Entrevistas</Link>
                    {isAuthenticated && (
                        <Link to="/my-applications" className="text-sm font-bold text-white/60 hover:text-white transition-colors tracking-tight">Mis Postulaciones</Link>
                    )}
                    <Link to="/dashboard" className="text-sm font-bold text-white/60 hover:text-white transition-colors tracking-tight">Panel</Link>
                </div>

                <div className="flex items-center gap-3">
                    {!isAuthenticated && !hideAuthButtons && (
                        <>
                            <Link to="/login" className="px-6 py-2 text-sm font-bold text-white/60 hover:text-white transition-colors">Ingresar</Link>
                            <Link to="/register">
                                <Button size="sm" className="px-6 rounded-xl">Empezar</Button>
                            </Link>
                        </>
                    )}

                    {isAuthenticated && (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                                <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                                    <span className="text-blue-300 text-xs font-black">
                                        {user?.email?.substring(0, 2).toUpperCase() || 'U'}
                                    </span>
                                </div>
                                <span className="text-xs font-bold text-white/80 tracking-tight">{user?.email}</span>
                            </div>
                            <button
                                onClick={() => { logout(); navigate('/'); }}
                                className="p-2 text-white/40 hover:text-red-400 transition-colors"
                                title="Cerrar Sesión"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
