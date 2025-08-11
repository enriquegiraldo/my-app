import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertDialog, 
  AlertDialogContent, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogDescription 
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, Mail, AlertTriangle } from 'lucide-react';

const AdminLogin = () => {
  const navigate = useNavigate();

  // State management
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);

  // Validation constants
  const MAX_LOGIN_ATTEMPTS = 3;
  const BLOCK_DURATION = 15 * 60 * 1000; // 15 minutes

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    // Block check
    if (isBlocked) {
      setError('Demasiados intentos fallidos. Intente nuevamente en 15 minutos.');
      return;
    }

    // Basic validations
    if (!email || !password) {
      setError('Todos los campos son obligatorios');
      return;
    }

    if (!emailRegex.test(email)) {
      setError('Formato de correo electrónico inválido');
      return;
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    try {
      // Simulated authentication (replace with actual backend call)
      const response = await authenticateAdmin(email, password);

      if (response.success) {
        // Reset login attempts on successful login
        setLoginAttempts(0);
        
        // Store session token securely
        localStorage.setItem('adminToken', response.token);
        
        // Navigate to admin dashboard
        navigate('/admin/dashboard');
      } else {
        handleFailedLogin();
      }
    } catch (err) {
      handleFailedLogin();
    }
  };

  const handleFailedLogin = () => {
    const newAttempts = loginAttempts + 1;
    setLoginAttempts(newAttempts);

    if (newAttempts >= MAX_LOGIN_ATTEMPTS) {
      setIsBlocked(true);
      setError('Demasiados intentos fallidos. Cuenta bloqueada temporalmente.');
      
      // Automatic unblock after BLOCK_DURATION
      setTimeout(() => {
        setIsBlocked(false);
        setLoginAttempts(0);
      }, BLOCK_DURATION);
    } else {
      setError('Credenciales incorrectas. Verifique sus datos.');
    }
  };

  // Simulated authentication function (replace with actual backend logic)
  const authenticateAdmin = async (email, password) => {
    // Placeholder for actual authentication
    // In a real scenario, this would be a secure backend API call
    if (email === 'admin@taller.com' && password === 'SecurePass123!') {
      return { 
        success: true, 
        token: 'simulated-secure-admin-token' 
      };
    }
    return { success: false };
  };

  const handlePasswordReset = () => {
    navigate('/recuperar-contrasena');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Panel de Administración
        </h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input 
              type="email" 
              placeholder="Correo electrónico" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              disabled={isBlocked}
            />
          </div>
          
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input 
              type="password" 
              placeholder="Contraseña" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10"
              disabled={isBlocked}
            />
          </div>
          
          {error && (
            <div className="flex items-center text-red-500 text-sm">
              <AlertTriangle className="mr-2" />
              {error}
            </div>
          )}
          
          <Button 
            type="submit" 
            className="w-full"
            disabled={isBlocked}
          >
            Iniciar Sesión
          </Button>
          
          <div className="text-center mt-4">
            <Button 
              variant="link" 
              type="button" 
              onClick={handlePasswordReset}
            >
              ¿Olvidaste tu contraseña?
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;