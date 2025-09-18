import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useSales } from '../../context/SalesContext';

interface LeadFormProps {
  onClose: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({ onClose }) => {
  const { addLead, atendentes } = useSales();
  const [formData, setFormData] = useState({
    nomeCliente: '',
    telefone: '',
    email: '',
    produto: '1 pote',
    valor: 60,
    status: 'Pix Gerado' as Lead['status'],
    atendenteId: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const atendente = atendentes.find(a => a.id === formData.atendenteId);
    if (!atendente) return;

    const novoLead = {
      ...formData,
      nomeAtendente: atendente.nome,
      dataStatus: new Date().toISOString(),
      proximaAcao: getProximaAcao(formData.status)
    };

    addLead(novoLead)
      .then(() => {
        onClose();
      })
      .catch((error) => {
        console.error('Erro ao salvar lead:', error);
        alert('Erro ao salvar lead. Tente novamente.');
      });
  };

  const getProximaAcao = (status: Lead['status']) => {
    switch (status) {
      case 'Pix Gerado':
        return 'Lembrete de pagamento em 2h';
      case 'Carrinho Abandonado':
        return 'Mensagem de recuperação enviada';
      case 'Cartão Recusado':
        return 'Contato manual necessário';
      default:
        return 'Aguardando ação';
    }
  };

  const produtoPrecos = {
    '1 pote': 60,
    '3 potes': 150,
    '6 potes': 280
  };

  const handleProdutoChange = (produto: string) => {
    setFormData(prev => ({
      ...prev,
      produto,
      valor: produtoPrecos[produto as keyof typeof produtoPrecos]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Novo Lead</h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Cliente</label>
        <input
          type="text"
          value={formData.nomeCliente}
          onChange={(e) => setFormData(prev => ({ ...prev, nomeCliente: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
        <input
          type="tel"
          value={formData.telefone}
          onChange={(e) => setFormData(prev => ({ ...prev, telefone: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Produto</label>
        <select
          value={formData.produto}
          onChange={(e) => handleProdutoChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="1 pote">1 pote - R$ 60</option>
          <option value="3 potes">3 potes - R$ 150</option>
          <option value="6 potes">6 potes - R$ 280</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="Pix Gerado">PIX Gerado</option>
          <option value="Carrinho Abandonado">Carrinho Abandonado</option>
          <option value="Cartão Recusado">Cartão Recusado</option>
          <option value="Pix Pago">PIX Pago</option>
          <option value="Cartão Pago">Cartão Pago</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Atendente</label>
        <select
          value={formData.atendenteId}
          onChange={(e) => setFormData(prev => ({ ...prev, atendenteId: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Selecione o atendente</option>
          {atendentes.filter(a => a.ativo).map(atendente => (
            <option key={atendente.id} value={atendente.id}>
              {atendente.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Salvar Lead
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};