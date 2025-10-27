import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password);
      toast.success('Login realizado com sucesso!');
      
      // Redirecionar baseado no role
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.roleName === 'tutor') {
        navigate('/tutor/dashboard');
      } else {
        navigate('/admin/dashboard');
      }
    } catch (error) {
      // Erro já tratado pelo interceptor
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 to-secondary-600 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="VetFlow" className="w-32 h-32 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white mb-2">VetFlow CRM</h1>
          <p className="text-primary-100">Gestão Veterinária com IA</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Entrar no Sistema</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn btn-primary py-3 text-lg"
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Não tem uma conta?{' '}
              <a href="/register" className="text-primary-600 hover:text-primary-700 font-medium">
                Cadastre-se
              </a>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-primary-100">
          <p className="font-semibold mb-2">Credenciais de Teste:</p>
          <div className="space-y-1">
            <p>👨‍💼 Admin: admin@vetflow.com / admin123</p>
            <p>👨‍⚕️ Veterinário: veterinario@vetflow.com / vet123</p>
            <p>👤 Tutor: tutor@vetflow.com / tutor123</p>
          </div>
        </div>
      </div>
    </div>
  );
}

