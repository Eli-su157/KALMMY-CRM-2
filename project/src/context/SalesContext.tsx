import React, { createContext, useContext, useState, useEffect } from 'react';
import { Atendente, Venda, Lead, Comissao } from '../types';
import { atendenteService, vendaService, leadService } from '../services/database';

interface SalesContextType {
  atendentes: Atendente[];
  vendas: Venda[];
  leads: Lead[];
  comissoes: Comissao[];
  addVenda: (venda: Omit<Venda, 'id'>) => void;
  updateLeadStatus: (leadId: string, novoStatus: Lead['status']) => void;
  addLead: (lead: Omit<Lead, 'id'>) => void;
  calcularComissoes: () => void;
}

const SalesContext = createContext<SalesContextType | undefined>(undefined);

export const SalesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [atendentes, setAtendentes] = useState<Atendente[]>([]);
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [comissoes, setComissoes] = useState<Comissao[]>([]);
  const [loading, setLoading] = useState(true);

  // Carregar dados iniciais
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [atendenteData, vendaData, leadData] = await Promise.all([
          atendenteService.getAll(),
          vendaService.getAll(),
          leadService.getAll()
        ]);
        
        setAtendentes(atendenteData);
        setVendas(vendaData);
        setLeads(leadData);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const addVenda = async (novaVenda: Omit<Venda, 'id'>) => {
    try {
      const venda = await vendaService.create(novaVenda);
      setVendas(prev => [venda, ...prev]);
    } catch (error) {
      console.error('Erro ao adicionar venda:', error);
      throw error;
    }
  };

  const updateLeadStatus = async (leadId: string, novoStatus: Lead['status']) => {
    try {
      const leadAtualizado = await leadService.updateStatus(leadId, novoStatus);
      setLeads(prev => prev.map(lead => 
        lead.id === leadId ? leadAtualizado : lead
      ));
    } catch (error) {
      console.error('Erro ao atualizar status do lead:', error);
      throw error;
    }
  };

  const addLead = async (novoLead: Omit<Lead, 'id'>) => {
    try {
      const lead = await leadService.create(novoLead);
      setLeads(prev => [lead, ...prev]);
    } catch (error) {
      console.error('Erro ao adicionar lead:', error);
      throw error;
    }
  };

  const calcularComissoes = () => {
    const vendasConfirmadas = vendas.filter(v => v.status === 'Confirmada');
    
    const comissoesCalculadas = atendentes.map(atendente => {
      const vendasAtendente = vendasConfirmadas.filter(v => v.atendenteId === atendente.id);
      const totalVendas = vendasAtendente.length;
      const valorTotal = vendasAtendente.reduce((sum, v) => sum + v.valor, 0);
      const comissaoBasica = valorTotal * 0.1; // 10% de comissão
      
      let bonusMeta = 0;
      if (totalVendas >= 100) bonusMeta = 600;
      else if (totalVendas >= 50) bonusMeta = 200;
      
      const percentualMeta = (totalVendas / atendente.meta) * 100;

      return {
        atendenteId: atendente.id,
        nomeAtendente: atendente.nome,
        vendas: totalVendas,
        valorTotal,
        comissaoBasica,
        bonusMeta,
        comissaoTotal: comissaoBasica + bonusMeta,
        meta: atendente.meta,
        percentualMeta
      };
    });

    setComissoes(comissoesCalculadas);
  };

  useEffect(() => {
    calcularComissoes();
  }, [vendas, atendentes]);

  return (
    <SalesContext.Provider value={{
      atendentes,
      vendas,
      leads,
      comissoes,
      addVenda,
      updateLeadStatus,
      addLead,
      calcularComissoes
    }}>
      {children}
    </SalesContext.Provider>
  );
};

export const useSales = () => {
  const context = useContext(SalesContext);
  if (context === undefined) {
    throw new Error('useSales must be used within a SalesProvider');
  }
  return context;
};