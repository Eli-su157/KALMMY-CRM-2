import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SalesProvider } from './context/SalesContext';
import { LoginForm } from './components/Auth/LoginForm';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { SalesManager } from './components/Sales/SalesManager';
import { LeadsManager } from './components/Leads/LeadsManager';
import { CommissionsManager } from './components/Commissions/CommissionsManager';
import { ReportsManager } from './components/Reports/ReportsManager';
import { AutomationManager } from './components/Automation/AutomationManager';

const AppContent: React.FC = () => {
  const { usuario, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!usuario) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'vendas':
        return <SalesManager />;
      case 'leads':
        return <LeadsManager />;
      case 'comissoes':
        return <CommissionsManager />;
      case 'relatorios':
        return isAdmin ? <ReportsManager /> : <div className="text-center py-12"><p className="text-gray-600">Acesso restrito ao administrador.</p></div>;
      case 'automacao':
        return isAdmin ? <AutomationManager /> : <div className="text-center py-12"><p className="text-gray-600">Acesso restrito ao administrador.</p></div>;
      case 'configuracoes':
        return isAdmin ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Configurações</h2>
            <p className="text-gray-600">Área de configurações do sistema em desenvolvimento.</p>
          </div>
        ) : <div className="text-center py-12"><p className="text-gray-600">Acesso restrito ao administrador.</p></div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <SalesProvider>
        <AppContent />
      </SalesProvider>
    </AuthProvider>
  );
}

export default App;