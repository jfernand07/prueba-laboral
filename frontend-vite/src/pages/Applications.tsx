import { useState, useEffect } from 'react';
import { applicationService } from '../services/api-service';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function Applications() {
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const data = await applicationService.findUserApplications();
                // NestJS ResponseInterceptor wraps data in a 'data' property
                setApplications(data.data || data);
            } catch (error) {
                console.error('Failed to fetch applications', error);
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
            case 'interview': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
            case 'accepted': return 'bg-green-500/20 text-green-400 border-green-500/50';
            case 'rejected': return 'bg-red-500/20 text-red-400 border-red-500/50';
            default: return 'bg-white/10 text-white/60 border-white/20';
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
            <div className="max-w-5xl mx-auto space-y-12">
                <div className="text-center md:text-left space-y-3">
                    <h1 className="text-5xl font-black tracking-tight leading-tight">
                        <span className="premium-gradient-text">Mis</span><br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Postulaciones</span>
                    </h1>
                    <p className="text-white/40 text-lg font-medium">Sigue el estado de tus procesos de selección en tiempo real</p>
                </div>

                <div className="space-y-6">
                    {applications.length === 0 ? (
                        <Card className="p-12 text-center">
                            <p className="text-white/40 font-medium">Aún no te has postulado a ninguna vacante.</p>
                        </Card>
                    ) : (
                        applications.map((app) => (
                            <Card key={app.id} className="p-8 group hover:border-blue-500/30 transition-all">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                                                {app.vacancy?.title}
                                            </h3>
                                            <p className="text-blue-400/80 font-bold tracking-wider text-sm mt-1 uppercase">
                                                {app.vacancy?.company}
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            <Badge variant="secondary" className="bg-white/5 border-white/10 text-white/60">
                                                {app.vacancy?.location}
                                            </Badge>
                                            <Badge variant="secondary" className="bg-white/5 border-white/10 text-white/60">
                                                {app.vacancy?.modality}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-3">
                                        <div className={`px-4 py-2 rounded-xl border text-xs font-black uppercase tracking-[0.2em] ${getStatusColor(app.status)}`}>
                                            {app.status === 'pending' ? 'Pendiente' : app.status === 'interview' ? 'Entrevista' : app.status === 'accepted' ? 'Aceptado' : 'Rechazado'}
                                        </div>
                                        <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">
                                            Postulado el {new Date(app.appliedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
