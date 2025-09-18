import React, { createContext, useContext, useState, useEffect } from 'react';
import { Usuario, AuthContextType } from '../types';
import { usuarioService } from '../services/database';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useEffect(() => {
    // Verificar se há usuário logado no localStorage
    const usuarioSalvo = localStorage.getItem('usuario');
    if (usuarioSalvo) {
      setUsuario(JSON.parse(usuarioSalvo));
    }
  }, []);

  const login = async (email: string, senha: string): Promise<boolean> => {
    try {
      const usuarioEncontrado = await usuarioService.login(email, senha);

      if (usuarioEncontrado) {
        setUsuario(usuarioEncontrado);
        localStorage.setItem('usuario', JSON.stringify(usuarioEncontrado));
        return true;
      }

      return false;
    } catch (error) {
      console.error('Erro no login:', error);
      return false;
    }
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
  };

  const isAdmin = usuario?.tipo === 'admin';
  const isAtendente = usuario?.tipo === 'atendente';

  return (
    <AuthContext.Provider value={{
      usuario,
      login,
      logout,
      isAdmin,
      isAtendente
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};