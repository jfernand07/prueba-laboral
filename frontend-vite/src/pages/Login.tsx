import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api-service';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Por favor, completa todos los campos');
            return;
        }

        setLoading(true);
        try {
            const response = await authService.login({ email, password });

            // Extract nested data from response (NestJS ResponseInterceptor effect)
            const { user, access_token } = response.data;

            login(user, access_token);

            // Role-based redirection
            if (user.role === 'admin' || user.role === 'gestor') {
                navigate('/dashboard');
            } else {
                navigate('/vacancies');
            }
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al iniciar sesión';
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
                        <h1 className="text-4xl font-black premium-gradient-text tracking-tight">Bienvenido</h1>
                        <p className="text-white/40 font-medium tracking-tight">Ingresa tus credenciales para continuar</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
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
                                Acceder al Panel
                            </Button>
                        </div>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-sm text-white/30 font-bold">
                            ¿No tienes cuenta?{' '}
                            <Link to="/register" className="text-blue-400 hover:text-blue-300 transition-colors">
                                Regístrate ahora
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
