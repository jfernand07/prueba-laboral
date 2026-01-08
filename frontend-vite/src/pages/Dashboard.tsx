import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService, applicationService, interviewsService } from '../services/api-service';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Dashboard() {
    const { user } = useAuth();
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [subscribedInterviews, setSubscribedInterviews] = useState<any[]>([]);
    const [stats, setStats] = useState({
        total: 0,
        active: 0,
        interviews: 0
    });

    const fetchData = async () => {
        try {
            const promises: Promise<any>[] = [
                userService.getProfile(),
                applicationService.findUserApplications()
            ];

            // Fetch subscribed interviews only for coder role
            if (user?.role === 'coder') {
                promises.push(interviewsService.getMySubscriptions());
            }

            const results = await Promise.all(promises);
            const [profileData, appsData, interviewsData] = results;

            // Extract nested data from response (NestJS ResponseInterceptor)
            const p = profileData.data || profileData;
            const apps = appsData.data || appsData;

            setProfile(p);
            setStats({
                total: apps.length,
                active: apps.filter((a: any) => a.status === 'pending').length,
                interviews: apps.filter((a: any) => a.status === 'interview').length
            });

            if (interviewsData) {
                const interviews = interviewsData.data || interviewsData;
                setSubscribedInterviews(interviews);
            }
        } catch (error) {
            console.error('Failed to fetch dashboard data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [user?.role]);

    const handleToggleSubscription = async () => {
        setSubmitting(true);
        try {
            const response = await userService.toggleSubscription(!profile.isSubscribed);
            const updatedProfile = response.data || response;
            setProfile(updatedProfile);
        } catch (error) {
            console.error('Failed to toggle subscription', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="pt-32 px-6 flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 px-6">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center md:text-left space-y-3">
                    <h1 className="text-5xl font-black tracking-tight leading-tight">
                        <span className="premium-gradient-text">Panel</span><br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Personal</span>
                    </h1>
                    <p className="text-white/40 text-lg font-medium tracking-tight">Gestiona tu carrera y aplicaciones en un solo lugar</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card className="flex flex-col items-center justify-center text-center p-10">
                        <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
                            <span className="text-blue-400 text-2xl font-black">{stats.total}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white/60 mb-1">Postulaciones</h3>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Total acumulado</p>
                    </Card>
                    <Card className="flex flex-col items-center justify-center text-center p-10">
                        <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30">
                            <span className="text-purple-400 text-2xl font-black">{stats.active}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white/60 mb-1">En Proceso</h3>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Revisión actual</p>
                    </Card>
                    <Card className="flex flex-col items-center justify-center text-center p-10">
                        <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/30">
                            <span className="text-emerald-400 text-2xl font-black">{stats.interviews}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white/60 mb-1">Entrevistas</h3>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Citas agendadas</p>
                    </Card>
                </div>

                {/* Subscribed Interviews Section for Coders */}
                {user?.role === 'coder' && subscribedInterviews.length > 0 && (
                    <Card className="p-10">
                        <h2 className="text-3xl font-black text-white mb-6">Mis Entrevistas Suscritas</h2>
                        <div className="grid gap-6 md:grid-cols-2">
                            {subscribedInterviews.map((interview) => (
                                <div key={interview.id} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                    <h3 className="text-xl font-bold text-white mb-2">{interview.title}</h3>
                                    <p className="text-white/60 mb-4 text-sm">{interview.description}</p>
                                    <div className="text-sm text-white/50 space-y-1">
                                        <p>📅 {new Intl.DateTimeFormat('es-CO', { dateStyle: 'full', timeStyle: 'short' }).format(new Date(interview.scheduledAt))}</p>
                                        <p>👤 Creado por: {interview.createdBy?.name || 'Desconocido'}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {/* Subscription Card */}
                <Card className="p-16 text-center rounded-[48px] bg-white/[0.02]" hoverEffect={false}>
                    <div className="max-w-2xl mx-auto space-y-10">
                        <div className={`w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto transition-all ${profile?.isSubscribed ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/50 shadow-2xl shadow-blue-500/20' : 'bg-white/5 text-white/10 ring-1 ring-white/10'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-4xl font-black premium-gradient-text tracking-tighter">
                                {profile?.isSubscribed ? 'Suscripción Activa' : 'Recibe Notificaciones'}
                            </h3>
                            <p className="text-white/30 text-lg font-medium leading-relaxed">
                                {profile?.isSubscribed
                                    ? 'Estás suscrito para recibir las mejores vacantes que coincidan con tu perfil directamente en tu correo.'
                                    : 'Suscríbete para recibir notificaciones inmediatas sobre nuevas vacantes y estados de tus entrevistas.'}
                            </p>
                        </div>

                        <div className="flex justify-center pt-2">
                            <Button
                                onClick={handleToggleSubscription}
                                isLoading={submitting}
                                variant={profile?.isSubscribed ? 'outline' : 'primary'}
                                className={`px-12 py-5 text-sm uppercase tracking-widest font-black rounded-2xl ${profile?.isSubscribed ? 'border-blue-500/30 hover:bg-blue-500/5' : ''}`}
                            >
                                {profile?.isSubscribed ? 'Cancelar Suscripción' : 'Suscribirme Ahora'}
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}

