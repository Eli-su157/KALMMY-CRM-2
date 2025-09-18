import React, { useState } from 'react';
import { Plus, Download, Filter } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { useAuth } from '../../context/AuthContext';
import { SalesForm } from './SalesForm';
import { SalesTable } from './SalesTable';

export const SalesManager: React.FC = () => {
  const { vendas, atendentes } = useSales();
  const { isAdmin, isAtendente, usuario } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [filtroAtendente, setFiltroAtendente] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('');

  let vendasFiltradas = vendas.filter(venda => {
    if (filtroAtendente && venda.atendenteId !== filtroAtendente) return false;
    if (filtroStatus && venda.status !== filtroStatus) return false;
    return true;
  });

  // Se for atendente, mostrar apenas suas vendas
  if (isAtendente && usuario?.atendenteId) {
    vendasFiltradas = vendasFiltradas.filter(venda => venda.atendenteId === usuario.atendenteId);
  }

  const exportarPlanilha = () => {
    const csvContent = [
      ['Data', 'Atendente', 'Cliente', 'Produto', 'Valor', 'Pagamento', 'Status'].join(','),
      ...vendasFiltradas.map(venda => [
        venda.data,
        venda.nomeAtendente,
        venda.nomeCliente,
        venda.produto,
        venda.valor,
        venda.formaPagamento,
        venda.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `vendas_${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            {isAdmin ? 'Gestão de Vendas' : 'Minhas Vendas'}
          </h2>
          <p className="text-gray-600 mt-1">
            {isAdmin 
              ? 'Registre e acompanhe todas as vendas da equipe' 
              : 'Registre suas vendas e acompanhe sua performance'
            }
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={exportarPlanilha}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar CSV
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nova Venda
          </button>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border flex gap-4 items-center">
        <Filter className="w-5 h-5 text-gray-500" />
        {isAdmin && (
          <select
            value={filtroAtendente}
            onChange={(e) => setFiltroAtendente(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os atendentes</option>
            {atendentes.map(atendente => (
              <option key={atendente.id} value={atendente.id}>
                {atendente.nome}
              </option>
            ))}
          </select>
        )}
        <select
          value={filtroStatus}
          onChange={(e) => setFiltroStatus(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todos os status</option>
          <option value="Confirmada">Confirmada</option>
          <option value="Pendente">Pendente</option>
          <option value="Cancelada">Cancelada</option>
        </select>
      </div>

      {/* Tabela de Vendas */}
      <SalesTable vendas={vendasFiltradas} />

      {/* Modal de Nova Venda */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Nova Venda</h3>
            <SalesForm onClose={() => setShowForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
};