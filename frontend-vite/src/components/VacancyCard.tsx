import { Link } from 'react-router-dom';
import type { Vacancy } from '../services/api-service';
import Button from './ui/Button';
import Badge from './ui/Badge';
import Card from './ui/Card';

interface VacancyCardProps {
    vacancy: Vacancy;
    onDelete?: (id: string) => void;
    userRole?: string;
}

export default function VacancyCard({ vacancy, onDelete, userRole }: VacancyCardProps) {
    return (
        <Card className="flex flex-col group h-full">
            <div className="flex justify-between items-start mb-8">
                <div className="space-y-2">
                    <h3 className="text-2xl font-black premium-gradient-text tracking-tight group-hover:text-blue-400 transition-colors line-clamp-1">{vacancy.title}</h3>
                    <p className="text-white/40 font-bold uppercase tracking-widest text-[11px]">{vacancy.company}</p>
                </div>
                <Badge variant={vacancy.isActive ? 'primary' : 'secondary'}>
                    {vacancy.isActive ? 'Activa' : 'Cerrada'}
                </Badge>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-10">
                <div className="space-y-1.5">
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] ml-0.5">Ubicación</p>
                    <p className="text-white/70 font-bold text-sm truncate">{vacancy.location}</p>
                </div>
                <div className="space-y-1.5">
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] ml-0.5">Experiencia</p>
                    <p className="text-white/70 font-bold text-sm">{vacancy.seniority}</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-10 flex-grow">
                {vacancy.technologies?.map((tech) => (
                    <span key={typeof tech === 'string' ? tech : tech.id} className="px-3 py-1.5 rounded-xl border border-white/10 text-[10px] font-bold text-white/50 bg-white/[0.02] tracking-wider transition-colors hover:border-white/30 hover:bg-white/5">
                        {typeof tech === 'string' ? tech : tech.name}
                    </span>
                ))}
            </div>

            <div className="mt-auto space-y-2">
                <Link to={`/vacancies/${vacancy.id}`} className="block">
                    <Button variant="secondary" className="w-full py-4 text-xs uppercase tracking-widest font-black transition-all">
                        Ver Detalles
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Button>
                </Link>

                {(userRole === 'admin' || userRole === 'gestor') && onDelete && (
                    <Button
                        variant="destructive"
                        onClick={() => onDelete(vacancy.id)}
                        className="w-full py-3 text-xs uppercase tracking-widest font-black"
                    >
                        Eliminar
                    </Button>
                )}
            </div>
        </Card>
    );
}
