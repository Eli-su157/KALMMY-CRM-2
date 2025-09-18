import React, { useState } from 'react';
import { Plus, Filter, MessageCircle } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { useAuth } from '../../context/AuthContext';
import { LeadsTable } from './LeadsTable';
import { LeadForm } from './LeadForm';

export const LeadsManager: React.FC = () => {
  const { leads, updateLeadStatus } = useSales();
  const { isAdmin, isAtendente, usuario } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [filtroStatus, setFiltroStatus] = useState('');

  let leadsFiltrados = filtroStatus ? leads.filter(lead => lead.status === filtroStatus) : leads;

  // Se for atendente, mostrar apenas seus leads
  if (isAtendente && usuario?.atendenteId) {
    leadsFiltrados = leadsFiltrados.filter(lead => lead.atendenteId === usuario.atendenteId);
  }

  const statusColors = {
    'Pix Gerado': 'bg-yellow-50 border-yellow-200 text-yellow-800',
    'Carrinho Abandonado': 'bg-orange-50 border-orange-200 text-orange-800',
    'Cartão Recusado': 'bg-red-50 border-red-200 text-red-800',
    'Pix Pago': 'bg-green-50 border-green-200 text-green-800',
    'Cartão Pago': 'bg-green-50 border-green-200 text-green-800'
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            {isAdmin ? 'Gestão de Leads' : 'Meus Leads'}
          </h2>
          <p className="text-gray-600 mt-1">
            {isAdmin 
              ? 'Acompanhe o status dos leads e automações' 
              : 'Acompanhe seus leads e oportunidades'
            }
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Lead
          </button>
        )}
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {Object.entries(statusColors).map(([status, colorClass]) => {
          const count = leadsFiltrados.filter(lead => lead.status === status).length;
          return (
            <div key={status} className={`p-4 rounded-lg border ${colorClass}`}>
              <div className="text-2xl font-bold">{count}</div>
              <div className="text-sm">{status}</div>
            </div>
          );
        })}
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border flex gap-4 items-center">
        <Filter className="w-5 h-5 text-gray-500" />
        <select
          value={filtroStatus}
          onChange={(e) => setFiltroStatus(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todos os status</option>
          <option value="Pix Gerado">PIX Gerado</option>
          <option value="Carrinho Abandonado">Carrinho Abandonado</option>
          <option value="Cartão Recusado">Cartão Recusado</option>
          <option value="Pix Pago">PIX Pago</option>
          <option value="Cartão Pago">Cartão Pago</option>
        </select>
      </div>

      {/* Tabela de Leads */}
      <LeadsTable leads={leadsFiltrados} onUpdateStatus={updateLeadStatus} />

      {/* Modal de Novo Lead */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <LeadForm onClose={() => setShowForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
};