import React from 'react';
import { Trophy, TrendingUp, DollarSign } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { useAuth } from '../../context/AuthContext';

export const CommissionsManager: React.FC = () => {
  const { comissoes, atendentes } = useSales();
  const { isAdmin, isAtendente, usuario } = useAuth();

  let comissoesData = comissoes;
  
  // Se for atendente, mostrar apenas suas comissões
  if (isAtendente && usuario?.atendenteId) {
    comissoesData = comissoes.filter(c => c.atendenteId === usuario.atendenteId);
  }

  const totalComissoes = comissoesData.reduce((sum, c) => sum + c.comissaoTotal, 0);
  const comissoesOrdenadas = [...comissoesData].sort((a, b) => b.comissaoTotal - a.comissaoTotal);

  const getMetaBadge = (percentual: number) => {
    if (percentual >= 100) return 'bg-green-500 text-white';
    if (percentual >= 75) return 'bg-yellow-500 text-white';
    if (percentual >= 50) return 'bg-blue-500 text-white';
    return 'bg-gray-400 text-white';
  };

  const getBonusText = (vendas: number) => {
    if (vendas >= 100) return 'Bônus Platinum: R$ 600';
    if (vendas >= 50) return 'Bônus Gold: R$ 200';
    return 'Sem bônus ainda';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          {isAdmin ? 'Sistema de Comissões' : 'Minhas Comissões'}
        </h2>
        <p className="text-gray-600 mt-1">
          {isAdmin 
            ? 'Acompanhe comissões, bônus e metas dos vendedores' 
            : 'Acompanhe suas comissões, bônus e metas'
          }
        </p>
      </div>

      {/* Resumo Geral */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center">
            <DollarSign className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-green-700">
                {isAdmin ? 'Total de Comissões' : 'Minha Comissão Total'}
              </p>
              <p className="text-2xl font-bold text-green-900">
                R$ {totalComissoes.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
        </div>

        {isAdmin && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center">
              <Trophy className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-blue-700">Top Performer</p>
                <p className="text-2xl font-bold text-blue-900">
                  {comissoesOrdenadas[0]?.nomeAtendente || '-'}
                </p>
              </div>
            </div>
          </div>
        )}

        {isAtendente && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center">
              <Trophy className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-blue-700">Minhas Vendas</p>
                <p className="text-2xl font-bold text-blue-900">
                  {comissoesOrdenadas[0]?.vendas || 0}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-orange-700">
                {isAdmin ? 'Metas Atingidas' : 'Progresso da Meta'}
              </p>
              <p className="text-2xl font-bold text-orange-900">
                {isAdmin 
                  ? `${comissoes.filter(c => c.percentualMeta >= 100).length}/${comissoes.length}`
                  : `${comissoesOrdenadas[0]?.percentualMeta.toFixed(0) || 0}%`
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Estrutura de Comissões */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Estrutura de Comissões</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700">Comissão Base</h4>
            <p className="text-gray-600">10% sobre o valor de cada venda confirmada</p>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700">Bônus por Meta</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>• 50 vendas: R$ 200,00 (Bônus Gold)</li>
              <li>• 100 vendas: R$ 600,00 (Bônus Platinum)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tabela de Comissões */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {isAdmin ? 'Performance Individual' : 'Minha Performance'}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {isAdmin && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Posição
                  </th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Atendente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vendas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Meta
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Faturamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Comissão Base
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bônus
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {comissoesOrdenadas.map((comissao, index) => (
                <tr key={comissao.atendenteId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0 ? 'bg-yellow-500' : 
                      index === 1 ? 'bg-gray-400' : 
                      index === 2 ? 'bg-orange-600' : 'bg-gray-300 text-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{comissao.nomeAtendente}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{comissao.vendas}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getMetaBadge(comissao.percentualMeta)}`}>
                        {comissao.percentualMeta.toFixed(0)}%
                      </div>
                      <span className="ml-2 text-sm text-gray-500">({comissao.meta})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    R$ {comissao.valorTotal.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    R$ {comissao.comissaoBasica.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">R$ {comissao.bonusMeta.toLocaleString('pt-BR')}</div>
                    <div className="text-xs text-gray-500">{getBonusText(comissao.vendas)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-lg font-bold text-green-600">
                      R$ {comissao.comissaoTotal.toLocaleString('pt-BR')}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};