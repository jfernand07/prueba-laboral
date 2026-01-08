import { vacancyService } from '../services/api-service';
import type { Vacancy } from '../services/api-service';
import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import VacancyCard from '../components/VacancyCard';

export default function Vacancies() {
    const { user } = useAuth();
    const [vacancies, setVacancies] = useState<Vacancy[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [techFilter, setTechFilter] = useState('');
    const [seniorityFilter, setSeniorityFilter] = useState('');
    const [modalityFilter, setModalityFilter] = useState('');

    // Create form state
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        description: '',
        location: '',
        salaryRange: '',
        technologies: '',
        seniority: '',
        maxApplicants: 10,
        modality: 'remoto'
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const fetchVacancies = async () => {
        setLoading(true);
        try {
            const activeFilters: any = {};
            if (techFilter && techFilter !== '') activeFilters.technology = techFilter;
            if (seniorityFilter && seniorityFilter !== '') activeFilters.seniority = seniorityFilter;
            if (modalityFilter && modalityFilter !== '') activeFilters.modality = modalityFilter;

            const response = await vacancyService.findAll(activeFilters);
            setVacancies(response.data || response);
        } catch (error) {
            console.error('Failed to fetch vacancies', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateVacancy = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const techArray = formData.technologies.split(',').map(t => t.trim()).filter(t => t);
            await vacancyService.create({
                ...formData,
                technologies: techArray,
                maxApplicants: Number(formData.maxApplicants)
            });
            setSuccess('Vacante creada exitosamente');
            setShowCreateForm(false);
            setFormData({
                title: '',
                company: '',
                description: '',
                location: '',
                salaryRange: '',
                technologies: '',
                seniority: '',
                maxApplicants: 10,
                modality: 'remoto'
            });
            fetchVacancies();
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Error al crear vacante');
        }
    };

    const handleDeleteVacancy = async (id: string) => {
        if (!confirm('¿Estás seguro de eliminar esta vacante?')) return;
        try {
            await vacancyService.delete(id);
            setSuccess('Vacante eliminada exitosamente');
            fetchVacancies();
        } catch (err: any) {
            console.error(err);
            setError('Error al eliminar vacante');
        }
    };

    useEffect(() => {
        fetchVacancies();
    }, [techFilter, seniorityFilter, modalityFilter]);

    const filteredVacancies = useMemo(() => {
        if (!searchTerm) return vacancies;
        const searchLower = searchTerm.toLowerCase();
        return vacancies.filter(v =>
            v.title.toLowerCase().includes(searchLower) ||
            v.company.toLowerCase().includes(searchLower)
        );
    }, [vacancies, searchTerm]);

    return (
        <div className="pt-24 pb-20 px-6">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center md:text-left space-y-3">
                    <h1 className="text-5xl font-black tracking-tight leading-tight">
                        <span className="premium-gradient-text">Explora</span><br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Vacantes</span>
                    </h1>
                    <p className="text-white/40 text-lg font-medium">Descubre posiciones exclusivas en las mejores empresas de tecnología</p>
                </div>

                {error && (
                    <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-500/20 border border-green-500 text-green-200 px-4 py-3 rounded mb-4">
                        {success}
                    </div>
                )}

                {(user?.role === "admin" || user?.role === "gestor") && (
                    <div className="bg-white/[0.03] backdrop-blur-3xl p-10 rounded-[40px] border border-white/10">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-black text-white">Gestionar Vacantes</h2>
                            <Button onClick={() => setShowCreateForm(!showCreateForm)}>
                                {showCreateForm ? 'Cancelar' : '+ Nueva Vacante'}
                            </Button>
                        </div>

                        {showCreateForm && (
                            <form onSubmit={handleCreateVacancy} className="grid md:grid-cols-2 gap-6">
                                <Input placeholder="Título" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                                <Input placeholder="Empresa" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} required />
                                <Input placeholder="Ubicación" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
                                <Input placeholder="Rango Salarial" value={formData.salaryRange} onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })} />
                                <Input placeholder="Tecnologías (separadas por coma)" value={formData.technologies} onChange={(e) => setFormData({ ...formData, technologies: e.target.value })} required />
                                <Input placeholder="Seniority" value={formData.seniority} onChange={(e) => setFormData({ ...formData, seniority: e.target.value })} required />
                                <Input type="number" placeholder="Máximo de aplicantes" value={formData.maxApplicants} onChange={(e) => setFormData({ ...formData, maxApplicants: Number(e.target.value) })} required />
                                <select className="w-full rounded-2xl bg-white/[0.04] border border-white/20 px-4 py-3 text-white" value={formData.modality} onChange={(e) => setFormData({ ...formData, modality: e.target.value })}>
                                    <option value="remoto" className="bg-slate-900">Remoto</option>
                                    <option value="híbrido" className="bg-slate-900">Híbrido</option>
                                    <option value="presencial" className="bg-slate-900">Presencial</option>
                                </select>
                                <textarea placeholder="Descripción" className="md:col-span-2 w-full rounded-2xl bg-white/[0.04] border border-white/20 px-4 py-3 text-white min-h-32" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
                                <Button type="submit" className="md:col-span-2">Crear Vacante</Button>
                            </form>
                        )}
                    </div>
                )}

                {/* Filter Section Section */}
                <div className="bg-white/[0.03] backdrop-blur-3xl p-10 rounded-[40px] border border-white/10 shadow-2xl shadow-black/40 ring-1 ring-white/10">
                    <div className="grid md:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <label className="ml-1 text-[11px] font-bold uppercase tracking-wider text-white/50">Búsqueda</label>
                            <Input
                                placeholder="Cargo o empresa..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-white/[0.03]"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="ml-1 text-[11px] font-bold uppercase tracking-wider text-white/50">Tecnología</label>
                            <select
                                className="w-full rounded-2xl bg-white/[0.04] border border-white/20 px-4 py-3 text-white appearance-none focus:border-blue-500/70 focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all font-medium text-sm"
                                value={techFilter}
                                onChange={(e) => setTechFilter(e.target.value)}
                            >
                                <option value="" className="bg-slate-900">Todas</option>
                                <option value="Java" className="bg-slate-900">Java</option>
                                <option value="Python" className="bg-slate-900">Python</option>
                                <option value="Node.js" className="bg-slate-900">Node.js</option>
                                <option value="React" className="bg-slate-900">React</option>
                                <option value="TypeScript" className="bg-slate-900">TypeScript</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="ml-1 text-[11px] font-bold uppercase tracking-wider text-white/50">Experiencia</label>
                            <select
                                className="w-full rounded-2xl bg-white/[0.04] border border-white/20 px-4 py-3 text-white appearance-none focus:border-blue-500/70 focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all font-medium text-sm"
                                value={seniorityFilter}
                                onChange={(e) => setSeniorityFilter(e.target.value)}
                            >
                                <option value="" className="bg-slate-900">Cualquiera</option>
                                <option value="Junior" className="bg-slate-900">Junior</option>
                                <option value="Semi-Senior" className="bg-slate-900">Semi-Senior</option>
                                <option value="Senior" className="bg-slate-900">Senior</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="ml-1 text-[11px] font-bold uppercase tracking-wider text-white/50">Modalidad</label>
                            <select
                                className="w-full rounded-2xl bg-white/[0.04] border border-white/20 px-4 py-3 text-white appearance-none focus:border-blue-500/70 focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all font-medium text-sm"
                                value={modalityFilter}
                                onChange={(e) => setModalityFilter(e.target.value)}
                            >
                                <option value="" className="bg-slate-900">Todas</option>
                                <option value="remoto" className="bg-slate-900">Remoto</option>
                                <option value="híbrido" className="bg-slate-900">Híbrido</option>
                                <option value="presencial" className="bg-slate-900">Presencial</option>
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-80 rounded-[32px] bg-white/[0.02] animate-pulse border border-white/5"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                        {filteredVacancies.map((vacancy) => (
                            <VacancyCard
                                key={vacancy.id}
                                vacancy={vacancy}
                                onDelete={handleDeleteVacancy}
                                userRole={user?.role}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
