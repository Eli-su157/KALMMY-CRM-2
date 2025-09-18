import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Users, 
  Target, 
  BarChart3, 
  MessageSquare,
  Settings
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const adminMenuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'vendas', label: 'Vendas', icon: ShoppingCart },
  { id: 'leads', label: 'Leads', icon: Users },
  { id: 'comissoes', label: 'Comissões', icon: Target },
  { id: 'relatorios', label: 'Relatórios', icon: BarChart3 },
  { id: 'automacao', label: 'Automação', icon: MessageSquare },
  { id: 'configuracoes', label: 'Configurações', icon: Settings }
];

const atendenteMenuItems = [
  { id: 'dashboard', label: 'Meu Dashboard', icon: LayoutDashboard },
  { id: 'vendas', label: 'Minhas Vendas', icon: ShoppingCart },
  { id: 'leads', label: 'Meus Leads', icon: Users },
  { id: 'comissoes', label: 'Minhas Comissões', icon: Target }
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { isAdmin, usuario } = useAuth();
  const menuItems = isAdmin ? adminMenuItems : atendenteMenuItems;

  return (
    <div className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 z-10">
      <div className="p-6">
        <h1 className="text-xl font-bold text-center">KALMMY - CRM</h1>
        <p className="text-gray-400 text-sm text-center mt-1">
          {isAdmin ? 'Gestão Comercial' : `Olá, ${usuario?.nome?.split(' ')[0]}`}
        </p>
      </div>
      
      <nav className="mt-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-800 transition-colors ${
                activeTab === item.id ? 'bg-blue-600 border-r-2 border-blue-400' : ''
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};