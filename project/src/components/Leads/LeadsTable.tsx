import React from 'react';
import { MessageCircle, Clock, CheckCircle } from 'lucide-react';
import { Lead } from '../../types';

interface LeadsTableProps {
  leads: Lead[];
  onUpdateStatus: (leadId: string, novoStatus: Lead['status']) => void;
}

export const LeadsTable: React.FC<LeadsTableProps> = ({ leads, onUpdateStatus }) => {
  const getStatusColor = (status: Lead['status']) => {
    switch (status) {
      case 'Pix Gerado':
        return 'bg-yellow-100 text-yellow-800';
      case 'Carrinho Abandonado':
        return 'bg-orange-100 text-orange-800';
      case 'Cartão Recusado':
        return 'bg-red-100 text-red-800';
      case 'Pix Pago':
      case 'Cartão Pago':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Lead['status']) => {
    switch (status) {
      case 'Pix Gerado':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'Carrinho Abandonado':
        return <MessageCircle className="w-4 h-4 text-orange-600" />;
      case 'Cartão Recusado':
        return <MessageCircle className="w-4 h-4 text-red-600" />;
      case 'Pix Pago':
      case 'Cartão Pago':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      default:
        return null;
    }
  };

  const statusOptions = [
    'Pix Gerado',
    'Carrinho Abandonado',
    'Cartão Recusado',
    'Pix Pago',
    'Cartão Pago'
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Produto
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Valor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Atendente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Data/Hora
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Próxima Ação
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leads.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                  Nenhum lead encontrado
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-medium">{lead.nomeCliente}</div>
                    <div className="text-sm text-gray-500">{lead.telefone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.produto}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    R$ {lead.valor.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(lead.status)}
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.nomeAtendente}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(lead.dataStatus).toLocaleDateString('pt-BR')}<br/>
                    <span className="text-xs text-gray-500">
                      {new Date(lead.dataStatus).toLocaleTimeString('pt-BR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {lead.proximaAcao}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={lead.status}
                      onChange={(e) => {
                        const novoStatus = e.target.value as Lead['status'];
                        onUpdateStatus(lead.id, novoStatus).catch((error) => {
                          console.error('Erro ao atualizar status:', error);
                          alert('Erro ao atualizar status. Tente novamente.');
                        });
                      }}
                      className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500"
                    >
                      {statusOptions.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};