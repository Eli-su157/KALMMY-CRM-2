import React from 'react';
import { ShoppingCart, Users, Target, DollarSign } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { useAuth } from '../../context/AuthContext';
import { MetricsCard } from './MetricsCard';

export const Dashboard: React.FC = () => {
  const { vendas, leads, comissoes, atendentes } = useSales();
  const { isAdmin, isAtendente, usuario } = useAuth();
  
  let vendasConfirmadas = vendas.filter(v => v.status === 'Confirmada');
  let leadsData = leads;
  let comissoesData = comissoes;

  // Se for atendente, filtrar apenas seus dados
  if (isAtendente && usuario?.atendenteId) {
    vendasConfirmadas = vendasConfirmadas.filter(v => v.atendenteId === usuario.atendenteId);
    leadsData = leads.filter(l => l.atendenteId === usuario.atendenteId);
    comissoesData = comissoes.filter(c => c.atendenteId === usuario.atendenteId);
  }

  const totalVendas = vendasConfirmadas.length;
  const faturamento = vendasConfirmadas.reduce((sum, v) => sum + v.valor, 0);
  const ticketMedio = totalVendas > 0 ? faturamento / totalVendas : 0;
  const leadsAtivos = leadsData.filter(l => l.status !== 'Pix Pago' && l.status !== 'Cartão Pago').length;
  
  const leadsPorStatus = {
    'Pix Gerado': leadsData.filter(l => l.status === 'Pix Gerado').length,
    'Carrinho Abandonado': leadsData.filter(l => l.status === 'Carrinho Abandonado').length,
    'Cartão Recusado': leadsData.filter(l => l.status === 'Cartão Recusado').length,
    'Convertidos': leadsData.filter(l => l.status === 'Pix Pago' || l.status === 'Cartão Pago').length
  };

  const topVendedores = (isAdmin ? comissoes : comissoesData)
    .sort((a, b) => b.vendas - a.vendas)
    .slice(0, isAdmin ? 3 : 1);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          {isAdmin ? 'Dashboard Executivo' : 'Meu Dashboard'}
        </h2>
        <p className="text-gray-600 mt-1">
          {isAdmin 
            ? 'Visão geral das vendas e performance da equipe' 
            : 'Sua performance e resultados de vendas'
          }
        </p>
      </div>

      {/* Métricas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard
          title="Total de Vendas"
          value={totalVendas}
          change={12}
          icon={<ShoppingCart className="w-6 h-6" />}
          color="blue"
        />
        <MetricsCard
          title="Faturamento"
          value={`R$ ${faturamento.toLocaleString('pt-BR')}`}
          change={8}
          icon={<DollarSign className="w-6 h-6" />}
          color="green"
        />
        <MetricsCard
          title="Ticket Médio"
          value={`R$ ${ticketMedio.toFixed(0)}`}
          change={-3}
          icon={<Target className="w-6 h-6" />}
          color="orange"
        />
        <MetricsCard
          title="Leads Ativos"
          value={leadsAtivos}
          icon={<Users className="w-6 h-6" />}
          color="red"
        />
      </div>

      {/* Status dos Leads */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Status dos Leads</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-2xl font-bold text-yellow-700">{leadsPorStatus['Pix Gerado']}</div>
            <div className="text-sm text-yellow-600">PIX Gerado</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="text-2xl font-bold text-orange-700">{leadsPorStatus['Carrinho Abandonado']}</div>
            <div className="text-sm text-orange-600">Carrinho Abandonado</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="text-2xl font-bold text-red-700">{leadsPorStatus['Cartão Recusado']}</div>
            <div className="text-sm text-red-600">Cartão Recusado</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-700">{leadsPorStatus['Convertidos']}</div>
            <div className="text-sm text-green-600">Convertidos</div>
          </div>
        </div>
      </div>

      {/* Ranking de Vendedores */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          {isAdmin ? 'Top Vendedores' : 'Minha Performance'}
        </h3>
        <div className="space-y-4">
          {topVendedores.map((vendedor, index) => (
            <div key={vendedor.atendenteId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                {isAdmin && (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                  }`}>
                    {index + 1}
                  </div>
                )}
                {isAtendente && (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white bg-blue-500">
                    <Target className="w-4 h-4" />
                  </div>
                )}
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">{vendedor.nomeAtendente}</div>
                  <div className="text-sm text-gray-600">{vendedor.vendas} vendas</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">R$ {vendedor.valorTotal.toLocaleString('pt-BR')}</div>
                <div className="text-sm text-gray-600">{vendedor.percentualMeta.toFixed(0)}% da meta</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};