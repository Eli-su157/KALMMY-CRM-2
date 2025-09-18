import React from 'react';
import { LogOut, User, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Header: React.FC = () => {
  const { usuario, logout, isAdmin } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isAdmin ? 'Painel Administrativo' : 'Meu Painel de Vendas'}
          </h1>
          <p className="text-gray-600 text-sm">
            {isAdmin ? 'Visão completa do sistema' : 'Registre suas vendas e acompanhe sua performance'}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-2">
            <div className={`p-2 rounded-lg ${isAdmin ? 'bg-red-100' : 'bg-blue-100'}`}>
              {isAdmin ? (
                <Shield className={`w-5 h-5 ${isAdmin ? 'text-red-600' : 'text-blue-600'}`} />
              ) : (
                <User className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <div>
              <div className="font-semibold text-gray-900">{usuario?.nome}</div>
              <div className="text-sm text-gray-600 capitalize">
                {isAdmin ? 'Administrador' : 'Atendente'}
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </div>
    </header>
  );
};