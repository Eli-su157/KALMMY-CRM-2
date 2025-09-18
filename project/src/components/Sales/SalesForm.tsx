import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { useAuth } from '../../context/AuthContext';

interface SalesFormProps {
  onClose: () => void;
}

export const SalesForm: React.FC<SalesFormProps> = ({ onClose }) => {
  const { addVenda, atendentes } = useSales();
  const { usuario, isAdmin, isAtendente } = useAuth();
  
  // Se for atendente, pré-seleciona seu próprio ID
  const atendenteInicial = isAtendente && usuario?.atendenteId ? usuario.atendenteId : '';
  
  const [formData, setFormData] = useState({
    data: new Date().toISOString().split('T')[0],
    atendenteId: atendenteInicial,
    nomeCliente: '',
    produto: '1 pote' as '1 pote' | '3 potes' | '6 potes',
    valor: 60,
    formaPagamento: 'Pix' as 'Pix' | 'Cartão' | 'Boleto' | 'Dinheiro',
    status: 'Confirmada' as 'Confirmada' | 'Pendente' | 'Cancelada'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const atendente = atendentes.find(a => a.id === formData.atendenteId);
    if (!atendente) return;

    const novaVenda = {
      ...formData,
      nomeAtendente: atendente.nome
    };

    addVenda(novaVenda)
      .then(() => {
        onClose();
      })
      .catch((error) => {
        console.error('Erro ao salvar venda:', error);
        alert('Erro ao salvar venda. Tente novamente.');
      });
  };

  const produtoPrecos = {
    '1 pote': 60,
    '3 potes': 150,
    '6 potes': 280
  };

  const handleProdutoChange = (produto: '1 pote' | '3 potes' | '6 potes') => {
    setFormData(prev => ({
      ...prev,
      produto,
      valor: produtoPrecos[produto]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Registrar Nova Venda</h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
        <input
          type="date"
          value={formData.data}
          onChange={(e) => setFormData(prev => ({ ...prev, data: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {isAdmin && (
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
      )}

      {isAtendente && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Atendente</label>
          <input
            type="text"
            value={usuario?.nome || ''}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
          />
        </div>
      )}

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
        <label className="block text-sm font-medium text-gray-700 mb-1">Produto</label>
        <select
          value={formData.produto}
          onChange={(e) => handleProdutoChange(e.target.value as '1 pote' | '3 potes' | '6 potes')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="1 pote">1 pote - R$ 60</option>
          <option value="3 potes">3 potes - R$ 150</option>
          <option value="6 potes">6 potes - R$ 280</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Valor</label>
        <input
          type="number"
          value={formData.valor}
          onChange={(e) => setFormData(prev => ({ ...prev, valor: parseFloat(e.target.value) }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Forma de Pagamento</label>
        <select
          value={formData.formaPagamento}
          onChange={(e) => setFormData(prev => ({ ...prev, formaPagamento: e.target.value as any }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="Pix">PIX</option>
          <option value="Cartão">Cartão</option>
          <option value="Boleto">Boleto</option>
          <option value="Dinheiro">Dinheiro</option>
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
          <option value="Confirmada">Confirmada</option>
          <option value="Pendente">Pendente</option>
          <option value="Cancelada">Cancelada</option>
        </select>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Salvar Venda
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