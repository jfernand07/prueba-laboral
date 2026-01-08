import { useState, useEffect } from "react";
import { interviewsService } from "../services/api-service";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";

interface Interview {
    id: string;
    title: string;
    description: string;
    scheduledAt: string;
    createdBy: { id: string; name: string };
    subscribers: { id: string }[];
}

export default function Interviews() {
    const { user } = useAuth();
    const [interviews, setInterviews] = useState<Interview[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Form state for creating interview
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [scheduledAt, setScheduledAt] = useState("");

    useEffect(() => {
        fetchInterviews();
    }, []);

    const fetchInterviews = async () => {
        try {
            const data = await interviewsService.findAll();
            setInterviews(data);
        } catch (err: any) {
            console.error(err);
            setError("Error al cargar entrevistas");
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        try {
            await interviewsService.create({
                title,
                description,
                scheduledAt: new Date(scheduledAt).toISOString(),
            });
            setSuccess("Entrevista creada exitosamente");
            setTitle("");
            setDescription("");
            setScheduledAt("");
            fetchInterviews();
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || "Error al crear entrevista");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("¿Estás seguro de eliminar esta entrevista?")) return;
        try {
            await interviewsService.delete(id);
            setSuccess("Entrevista eliminada");
            fetchInterviews();
        } catch (err: any) {
            console.error(err);
            setError("Error al eliminar entrevista");
        }
    };

    const handleSubscribe = async (id: string) => {
        try {
            await interviewsService.subscribe(id);
            setSuccess("Te has suscrito exitosamente");
            fetchInterviews();
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || "Error al suscribirse");
        }
    };

    const isSubscribed = (interview: Interview) => {
        return interview.subscribers.some(sub => sub.id === user?.id);
    };

    if (loading) return <div className="p-8 text-center">Cargando...</div>;

    return (
        <div className="container mx-auto px-4 py-8 mt-20">
            <h1 className="text-3xl font-bold mb-8 text-white">Entrevistas</h1>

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
                <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 mb-8">
                    <h2 className="text-xl font-semibold mb-4 text-white">Crear Nueva Entrevista</h2>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white/80">Título</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white/80">Descripción</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white/80">Fecha y Hora</label>
                            <input
                                type="datetime-local"
                                value={scheduledAt}
                                onChange={(e) => setScheduledAt(e.target.value)}
                                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>
                        <Button type="submit">Crear Entrevista</Button>
                    </form>
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {interviews.map((interview) => (
                    <div key={interview.id} className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-lg hover:border-white/20 transition-all">
                        <h3 className="text-xl font-semibold mb-2 text-white">{interview.title}</h3>
                        <p className="text-white/60 mb-4">{interview.description}</p>
                        <div className="text-sm text-white/50 mb-6 space-y-1">
                            <p className="flex items-center gap-2">
                                📅 {new Intl.DateTimeFormat('es-CO', { dateStyle: 'full', timeStyle: 'short' }).format(new Date(interview.scheduledAt))}
                            </p>
                            <p>👤 Creado por: {interview.createdBy?.name || 'Desconocido'}</p>
                            <p>👥 Suscritos: {interview.subscribers.length}</p>
                        </div>

                        <div className="flex gap-2">
                            {user?.role === "coder" && (
                                <Button
                                    onClick={() => handleSubscribe(interview.id)}
                                    disabled={isSubscribed(interview)}
                                    variant={isSubscribed(interview) ? "secondary" : "primary"}
                                    className="w-full"
                                >
                                    {isSubscribed(interview) ? "Suscrito ✅" : "Suscribirme"}
                                </Button>
                            )}

                            {(user?.role === "admin" || user?.role === "gestor") && (
                                <Button
                                    variant="destructive"
                                    onClick={() => handleDelete(interview.id)}
                                    className="w-full"
                                >
                                    Eliminar
                                </Button>
                            )}
                        </div>
                    </div>
                ))}

                {interviews.length === 0 && (
                    <div className="col-span-full text-center py-12">
                        <p className="text-white/40 text-lg">No hay entrevistas programadas.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
