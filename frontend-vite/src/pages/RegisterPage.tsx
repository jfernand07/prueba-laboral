import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api-service';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Basic client-side validation
        if (!name || !email || !password) {
            setError('Todos los campos son obligatorios');
            return;
        }

        if (password.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres');
            return;
        }

        if (!email.includes('@')) {
            setError('Email inválido');
            return;
        }

        setLoading(true);
        try {
            await authService.register({
                email,
                password,
                name
            });
            navigate('/login');
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al crear la cuenta';
            setError(Array.isArray(message) ? message[0] : message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6 pt-20">
            <div className="w-full max-w-xl animate-fade-in-up">
                <Card className="p-12 rounded-[40px]" hoverEffect={false}>
                    <div className="text-center mb-10 space-y-2">
                        <h1 className="text-4xl font-black premium-gradient-text tracking-tight">Crear Cuenta</h1>
                        <p className="text-white/40 font-medium tracking-tight">Únete a la nueva era de empleabilidad técnica</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Nombre Completo"
                            type="text"
                            placeholder="Juan Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <Input
                            label="Correo Electrónico"
                            type="email"
                            placeholder="tu@correo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            label="Contraseña"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            error={error}
                        />

                        <div className="pt-4">
                            <Button
                                type="submit"
                                className="w-full py-5 text-sm uppercase tracking-widest font-black"
                                isLoading={loading}
                            >
                                Registrarme
                            </Button>
                        </div>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-sm text-white/30 font-bold">
                            ¿Ya tienes cuenta?{' '}
                            <Link to="/login" className="text-blue-400 hover:text-blue-300 transition-colors">
                                Inicia sesión
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
