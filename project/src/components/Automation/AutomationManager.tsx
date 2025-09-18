import React, { useState } from 'react';
import { MessageSquare, Play, Pause, Settings } from 'lucide-react';
import { automacaoService } from '../../services/database';
import { AutomacaoMensagem } from '../../types';

export const AutomationManager: React.FC = () => {
  const [automacoes, setAutomacoes] = useState<AutomacaoMensagem[]>([]);
  const [editando, setEditando] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Carregar automações
  React.useEffect(() => {
    const loadAutomacoes = async () => {
      try {
        const data = await automacaoService.getAll();
        setAutomacoes(data);
      } catch (error) {
        console.error('Erro ao carregar automações:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAutomacoes();
  }, []);

  const toggleAutomacao = async (id: string) => {
    try {
      const automacao = automacoes.find(a => a.id === id);
      if (!automacao) return;

      const updated = await automacaoService.update(id, { ativo: !automacao.ativo });
      setAutomacoes(prev => prev.map(auto => 
        auto.id === id ? updated : auto
      ));
    } catch (error) {
      console.error('Erro ao atualizar automação:', error);
    }
  };

  const salvarAutomacao = async (id: string) => {
    try {
      const automacao = automacoes.find(a => a.id === id);
      if (!automacao) return;

      await automacaoService.update(id, automacao);
      setEditando(null);
    } catch (error) {
      console.error('Erro ao salvar automação:', error);
    }
  };

  const getStatusColor = (status: AutomacaoMensagem['status']) => {
    switch (status) {
      case 'Pix Gerado':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Carrinho Abandonado':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Cartão Recusado':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Pix Pago':
      case 'Cartão Pago':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Automação de Mensagens</h2>
        <p className="text-gray-600 mt-1">Configure mensagens automáticas baseadas no status dos leads</p>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center">
            <MessageSquare className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-blue-700">Total de Automações</p>
              <p className="text-3xl font-bold text-blue-900">{automacoes.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center">
            <Play className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-green-700">Automações Ativas</p>
              <p className="text-3xl font-bold text-green-900">
                {automacoes.filter(a => a.ativo).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
          <div className="flex items-center">
            <Settings className="w-8 h-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-orange-700">Taxa de Ativação</p>
              <p className="text-3xl font-bold text-orange-900">
                {automacoes.length > 0 ? Math.round((automacoes.filter(a => a.ativo).length / automacoes.length) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Automações */}
      <div className="space-y-4">
        {automacoes.map(automacao => (
          <div key={automacao.id} className="bg-white border rounded-xl p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(automacao.status)}`}>
                    {automacao.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleAutomacao(automacao.id)}
                      className={`flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        automacao.ativo 
                          ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {automacao.ativo ? (
                        <>
                          <Play className="w-3 h-3 mr-1" />
                          Ativo
                        </>
                      ) : (
                        <>
                          <Pause className="w-3 h-3 mr-1" />
                          Inativo
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">{automacao.titulo}</h3>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-3">
                  <p className="text-sm text-gray-700 leading-relaxed">{automacao.mensagem}</p>
                </div>

                <div className="flex items-center text-sm text-gray-500">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  {automacao.tempoEspera > 0 
                    ? `Enviada após ${automacao.tempoEspera} hora(s)`
                    : 'Enviada imediatamente'
                  }
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={() => setEditando(editando === automacao.id ? null : automacao.id)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Área de Edição (expandida) */}
            {editando === automacao.id && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Título da Automação
                    </label>
                    <input
                      type="text"
                      value={automacao.titulo}
                      onChange={(e) => {
                        setAutomacoes(prev => prev.map(auto => 
                          auto.id === automacao.id ? { ...auto, titulo: e.target.value } : auto
                        ));
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tempo de Espera (horas)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="24"
                      value={automacao.tempoEspera}
                      onChange={(e) => {
                        setAutomacoes(prev => prev.map(auto => 
                          auto.id === automacao.id ? { ...auto, tempoEspera: parseInt(e.target.value) || 0 } : auto
                        ));
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    rows={4}
                    value={automacao.mensagem}
                    onChange={(e) => {
                      setAutomacoes(prev => prev.map(auto => 
                        auto.id === automacao.id ? { ...auto, mensagem: e.target.value } : auto
                      ));
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Digite a mensagem automática..."
                  />
                </div>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    onClick={() => setEditando(null)}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => salvarAutomacao(automacao.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Salvar Alterações
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Instruções de Integração */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">Integração com Plataforma de Checkout</h3>
        <div className="space-y-2 text-sm text-blue-800">
          <p>• Configure webhooks na sua plataforma de checkout para atualizar status automaticamente</p>
          <p>• Use os placeholders [NOME_CLIENTE], [LINK_PIX], [LINK_CARRINHO] nas mensagens</p>
          <p>• As mensagens são enviadas via WhatsApp Business API integrada</p>
          <p>• Configure os tempos de espera para não ser muito intrusivo</p>
        </div>
      </div>
    </div>
  );
};