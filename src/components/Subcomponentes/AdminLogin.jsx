import React, { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { LockIcon, UserIcon } from 'lucide-react';

const AdminLogin = ({ onAdminExit }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Credenciales de ejemplo (en un escenario real, usa autenticación segura)
  const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'taller2024'
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (username === ADMIN_CREDENTIALS.username && 
        password === ADMIN_CREDENTIALS.password) {
      setIsLoggedIn(true);
    } else {
      setError('Credenciales incorrectas');
    }
  };

  const renderAdminDashboard = () => (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          Panel de Administración
          <Button variant="destructive" onClick={onAdminExit}>
            Salir
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-100 p-4 rounded">
            <h3 className="font-bold mb-2">Gestión de Productos</h3>
            <Button className="w-full mb-2">Agregar Camiseta</Button>
            <Button className="w-full mb-2">Editar Inventario</Button>
            <Button className="w-full">Actualizar Precios</Button>
          </div>
          
          <div className="bg-gray-100 p-4 rounded">
            <h3 className="font-bold mb-2">Gestión de Pedidos</h3>
            <Button className="w-full mb-2">Ver Pedidos Pendientes</Button>
            <Button className="w-full mb-2">Historial de Ventas</Button>
            <Button className="w-full">Generar Informes</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderLoginForm = () => (
    <Card className="w-96 mx-auto">
      <CardHeader>
        <CardTitle>Inicio de Sesión Admin</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <UserIcon className="absolute left-3 top-3 text-gray-400" />
            <Input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="pl-10"
              required
            />
          </div>
          
          <div className="relative">
            <LockIcon className="absolute left-3 top-3 text-gray-400" />
            <Input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10"
              required
            />
          </div>
          
          {error && (
            <div className="text-red-500 text-sm text-center">
              {error}
            </div>
          )}
          
          <Button type="submit" className="w-full">
            Iniciar Sesión
          </Button>
        </form>
      </CardContent>
    </Card>
  );

  return isLoggedIn ? renderAdminDashboard() : renderLoginForm();
};

export default AdminLogin;