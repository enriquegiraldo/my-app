import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header>
      <nav>
        <div>Logo</div>
        {user && (
          <>
            <span>Bienvenido, {user.nombre}</span>
            <button onClick={logout}>Cerrar Sesión</button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;