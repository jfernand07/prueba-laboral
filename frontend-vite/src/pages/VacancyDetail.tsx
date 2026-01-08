import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { vacancyService, applicationService } from '../services/api-service';
import type { Vacancy } from '../services/api-service';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';

export default function VacancyDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [vacancy, setVacancy] = useState<Vacancy | null>(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchVacancy();
    }, [id]);

    const fetchVacancy = async () => {
        try {
            const response = await vacancyService.findOne(id!);
            setVacancy(response.data || response);
        } catch (err) {
            console.error('Failed to fetch vacancy', err);
            setError('No se pudo cargar la vacante');
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        setApplying(true);
        setError('');
        setSuccess('');
        try {
            await applicationService.apply(id!);
            setSuccess('¡Aplicación enviada exitosamente!');
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Error al aplicar a la vacante');
        } finally {
            setApplying(false);
        }
    };

    if (loading) {
        return (
            <div className="pt-32 px-6 flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!vacancy) {
        return (
            <div className="pt-32 px-6 text-center">
                <p className="text-white/60 text-lg">Vacante no encontrada</p>
                <Button onClick={() => navigate('/vacancies')} className="mt-4">Volver a Vacantes</Button>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 px-6">
            <div className="max-w-4xl mx-auto space-y-8">
                <Button variant="outline" onClick={() => navigate('/vacancies')} className="mb-4">
                    ← Volver a Vacantes
                </Button>

                {error && (
                    <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-500/20 border border-green-500 text-green-200 px-4 py-3 rounded">
                        {success}
                    </div>
                )}

                <Card className="p-12">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h1 className="text-4xl font-black premium-gradient-text mb-2">{vacancy.title}</h1>
                            <p className="text-white/60 text-xl font-bold">{vacancy.company}</p>
                        </div>
                        <Badge variant={vacancy.isActive ? 'primary' : 'secondary'}>
                            {vacancy.isActive ? 'Activa' : 'Cerrada'}
                        </Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-10">
                        <div className="space-y-2">
                            <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Ubicación</p>
                            <p className="text-white font-semibold">{vacancy.location}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Experiencia</p>
                            <p className="text-white font-semibold">{vacancy.seniority}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Modalidad</p>
                            <p className="text-white font-semibold capitalize">{vacancy.modality}</p>
                        </div>
                    </div>

                    {vacancy.salaryRange && (
                        <div className="mb-10">
                            <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-2">Rango Salarial</p>
                            <p className="text-white font-semibold text-lg">{vacancy.salaryRange}</p>
                        </div>
                    )}

                    <div className="mb-10">
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Tecnologías Requeridas</p>
                        <div className="flex flex-wrap gap-3">
                            {vacancy.technologies?.map((tech) => (
                                <span
                                    key={typeof tech === 'string' ? tech : tech.id}
                                    className="px-4 py-2 rounded-xl border border-blue-500/30 text-sm font-bold text-blue-400 bg-blue-500/10"
                                >
                                    {typeof tech === 'string' ? tech : tech.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="mb-10">
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Descripción</p>
                        <p className="text-white/80 leading-relaxed whitespace-pre-line">{vacancy.description}</p>
                    </div>

                    {user?.role === 'coder' && vacancy.isActive && (
                        <Button
                            onClick={handleApply}
                            isLoading={applying}
                            className="w-full py-4 text-sm uppercase tracking-widest font-black"
                        >
                            Aplicar a esta Vacante
                        </Button>
                    )}
                </Card>
            </div>
        </div>
    );
}
