import React, { useState } from 'react';
import { Calendar, Download, BarChart } from 'lucide-react';
import { useSales } from '../../context/SalesContext';

export const ReportsManager: React.FC = () => {
  const { vendas, atendentes } = useSales();
  const [periodoInicio, setPeriodoInicio] = useState(new Date().toISOString().split('T')[0]);
  const [periodoFim, setPeriodoFim] = useState(new Date().toISOString().split('T')[0]);
  
  const vendasPeriodo = vendas.filter(venda => 
    venda.status === 'Confirmada' &&
    venda.data >= periodoInicio && 
    venda.data <= periodoFim
  );

  const totalVendas = vendasPeriodo.length;
  const faturamento = vendasPeriodo.reduce((sum, v) => sum + v.valor, 0);
  const ticketMedio = totalVendas > 0 ? faturamento / totalVendas : 0;

  // Vendas por atendente
  const vendasPorAtendente = atendentes.map(atendente => {
    const vendasAtendente = vendasPeriodo.filter(v => v.atendenteId === atendente.id);
    return {
      nome: atendente.nome,
      vendas: vendasAtendente.length,
      valor: vendasAtendente.reduce((sum, v) => sum + v.valor, 0)
    };
  }).sort((a, b) => b.valor - a.valor);

  // Vendas por produto
  const vendasPorProduto = ['1 pote', '3 potes', '6 potes'].map(produto => {
    const vendasProduto = vendasPeriodo.filter(v => v.produto === produto);
    return {
      produto,
      quantidade: vendasProduto.length,
      valor: vendasProduto.reduce((sum, v) => sum + v.valor, 0)
    };
  }).sort((a, b) => b.valor - a.valor);

  // Vendas por forma de pagamento
  const vendasPorPagamento = ['Pix', 'Cartão', 'Boleto', 'Dinheiro'].map(pagamento => {
    const vendasPagamento = vendasPeriodo.filter(v => v.formaPagamento === pagamento);
    return {
      pagamento,
      quantidade: vendasPagamento.length,
      valor: vendasPagamento.reduce((sum, v) => sum + v.valor, 0),
      percentual: totalVendas > 0 ? (vendasPagamento.length / totalVendas) * 100 : 0
    };
  }).sort((a, b) => b.valor - a.valor);

  const exportarRelatorio = () => {
    const csvContent = [
      ['RELATÓRIO DE VENDAS'],
      [`Período: ${periodoInicio} a ${periodoFim}`],
      [''],
      ['RESUMO GERAL'],
      ['Total de Vendas', totalVendas],
      ['Faturamento Total', `R$ ${faturamento.toLocaleString('pt-BR')}`],
      ['Ticket Médio', `R$ ${ticketMedio.toFixed(2)}`],
      [''],
      ['VENDAS POR ATENDENTE'],
      ['Atendente', 'Vendas', 'Faturamento'],
      ...vendasPorAtendente.map(v => [v.nome, v.vendas, `R$ ${v.valor.toLocaleString('pt-BR')}`]),
      [''],
      ['VENDAS POR PRODUTO'],
      ['Produto', 'Quantidade', 'Faturamento'],
      ...vendasPorProduto.map(p => [p.produto, p.quantidade, `R$ ${p.valor.toLocaleString('pt-BR')}`])
    ].map(row => Array.isArray(row) ? row.join(',') : row).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `relatorio_vendas_${periodoInicio}_${periodoFim}.csv`);
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Relatórios de Vendas</h2>
          <p className="text-gray-600 mt-1">Análises detalhadas de performance e vendas</p>
        </div>
        <button
          onClick={exportarRelatorio}
          className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          Exportar Relatório
        </button>
      </div>

      {/* Seletor de Período */}
      <div className="bg-white p-4 rounded-xl shadow-sm border flex gap-4 items-center">
        <Calendar className="w-5 h-5 text-gray-500" />
        <div className="flex items-center gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Data Início</label>
            <input
              type="date"
              value={periodoInicio}
              onChange={(e) => setPeriodoInicio(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Data Fim</label>
            <input
              type="date"
              value={periodoFim}
              onChange={(e) => setPeriodoFim(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Resumo do Período */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center">
            <BarChart className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-blue-700">Total de Vendas</p>
              <p className="text-3xl font-bold text-blue-900">{totalVendas}</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center">
            <Calendar className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-green-700">Faturamento</p>
              <p className="text-3xl font-bold text-green-900">
                R$ {faturamento.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold">
              ₧
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-orange-700">Ticket Médio</p>
              <p className="text-3xl font-bold text-orange-900">
                R$ {ticketMedio.toFixed(0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Análise por Atendente */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Performance por Atendente</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Atendente</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Vendas</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Faturamento</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">% do Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {vendasPorAtendente.map((atendente, index) => (
                <tr key={atendente.nome} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{atendente.nome}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{atendente.vendas}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">
                    R$ {atendente.valor.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${faturamento > 0 ? (atendente.valor / faturamento) * 100 : 0}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">
                        {faturamento > 0 ? ((atendente.valor / faturamento) * 100).toFixed(1) : 0}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grid de Análises */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendas por Produto */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Vendas por Produto</h3>
          <div className="space-y-4">
            {vendasPorProduto.map(produto => (
              <div key={produto.produto} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{produto.produto}</div>
                  <div className="text-sm text-gray-600">{produto.quantidade} vendas</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    R$ {produto.valor.toLocaleString('pt-BR')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vendas por Forma de Pagamento */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Formas de Pagamento</h3>
          <div className="space-y-4">
            {vendasPorPagamento.map(pagamento => (
              <div key={pagamento.pagamento} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{pagamento.pagamento}</div>
                  <div className="text-sm text-gray-600">
                    {pagamento.quantidade} vendas ({pagamento.percentual.toFixed(1)}%)
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    R$ {pagamento.valor.toLocaleString('pt-BR')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};