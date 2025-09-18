import { supabase } from '../lib/supabase';
import { Atendente, Venda, Lead, AutomacaoMensagem, Usuario } from '../types';

// Serviços para Atendentes
export const atendenteService = {
  async getAll(): Promise<Atendente[]> {
    const { data, error } = await supabase
      .from('atendentes')
      .select('*')
      .order('nome');
    
    if (error) throw error;
    return data || [];
  },

  async create(atendente: Omit<Atendente, 'id'>): Promise<Atendente> {
    const { data, error } = await supabase
      .from('atendentes')
      .insert(atendente)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: Partial<Atendente>): Promise<Atendente> {
    const { data, error } = await supabase
      .from('atendentes')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Serviços para Usuários
export const usuarioService = {
  async login(email: string, senha: string): Promise<Usuario | null> {
    const { data, error } = await supabase
      .from('usuarios')
      .select(`
        *,
        atendentes (
          id,
          nome,
          email
        )
      `)
      .eq('email', email)
      .eq('senha', senha)
      .eq('ativo', true)
      .single();
    
    if (error) return null;
    return data;
  },

  async getAll(): Promise<Usuario[]> {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .order('nome');
    
    if (error) throw error;
    return data || [];
  }
};

// Serviços para Vendas
export const vendaService = {
  async getAll(): Promise<Venda[]> {
    const { data, error } = await supabase
      .from('vendas')
      .select(`
        *,
        atendentes (
          nome
        )
      `)
      .order('data', { ascending: false });
    
    if (error) throw error;
    
    return (data || []).map(venda => ({
      id: venda.id,
      data: venda.data,
      atendenteId: venda.atendente_id,
      nomeAtendente: venda.atendentes?.nome || '',
      nomeCliente: venda.nome_cliente,
      produto: venda.produto,
      valor: venda.valor,
      formaPagamento: venda.forma_pagamento,
      status: venda.status
    }));
  },

  async create(venda: Omit<Venda, 'id'>): Promise<Venda> {
    const { data, error } = await supabase
      .from('vendas')
      .insert({
        data: venda.data,
        atendente_id: venda.atendenteId,
        nome_cliente: venda.nomeCliente,
        produto: venda.produto,
        valor: venda.valor,
        forma_pagamento: venda.formaPagamento,
        status: venda.status
      })
      .select(`
        *,
        atendentes (
          nome
        )
      `)
      .single();
    
    if (error) throw error;
    
    return {
      id: data.id,
      data: data.data,
      atendenteId: data.atendente_id,
      nomeAtendente: data.atendentes?.nome || '',
      nomeCliente: data.nome_cliente,
      produto: data.produto,
      valor: data.valor,
      formaPagamento: data.forma_pagamento,
      status: data.status
    };
  }
};

// Serviços para Leads
export const leadService = {
  async getAll(): Promise<Lead[]> {
    const { data, error } = await supabase
      .from('leads')
      .select(`
        *,
        atendentes (
          nome
        )
      `)
      .order('data_status', { ascending: false });
    
    if (error) throw error;
    
    return (data || []).map(lead => ({
      id: lead.id,
      nomeCliente: lead.nome_cliente,
      telefone: lead.telefone,
      email: lead.email,
      produto: lead.produto,
      valor: lead.valor,
      status: lead.status,
      dataStatus: lead.data_status,
      atendenteId: lead.atendente_id,
      nomeAtendente: lead.atendentes?.nome || '',
      ultimaMensagem: lead.ultima_mensagem,
      proximaAcao: lead.proxima_acao
    }));
  },

  async create(lead: Omit<Lead, 'id'>): Promise<Lead> {
    const { data, error } = await supabase
      .from('leads')
      .insert({
        nome_cliente: lead.nomeCliente,
        telefone: lead.telefone,
        email: lead.email,
        produto: lead.produto,
        valor: lead.valor,
        status: lead.status,
        data_status: lead.dataStatus,
        atendente_id: lead.atendenteId,
        ultima_mensagem: lead.ultimaMensagem,
        proxima_acao: lead.proximaAcao
      })
      .select(`
        *,
        atendentes (
          nome
        )
      `)
      .single();
    
    if (error) throw error;
    
    return {
      id: data.id,
      nomeCliente: data.nome_cliente,
      telefone: data.telefone,
      email: data.email,
      produto: data.produto,
      valor: data.valor,
      status: data.status,
      dataStatus: data.data_status,
      atendenteId: data.atendente_id,
      nomeAtendente: data.atendentes?.nome || '',
      ultimaMensagem: data.ultima_mensagem,
      proximaAcao: data.proxima_acao
    };
  },

  async updateStatus(id: string, status: Lead['status']): Promise<Lead> {
    const { data, error } = await supabase
      .from('leads')
      .update({ 
        status, 
        data_status: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select(`
        *,
        atendentes (
          nome
        )
      `)
      .single();
    
    if (error) throw error;
    
    return {
      id: data.id,
      nomeCliente: data.nome_cliente,
      telefone: data.telefone,
      email: data.email,
      produto: data.produto,
      valor: data.valor,
      status: data.status,
      dataStatus: data.data_status,
      atendenteId: data.atendente_id,
      nomeAtendente: data.atendentes?.nome || '',
      ultimaMensagem: data.ultima_mensagem,
      proximaAcao: data.proxima_acao
    };
  }
};

// Serviços para Automação
export const automacaoService = {
  async getAll(): Promise<AutomacaoMensagem[]> {
    const { data, error } = await supabase
      .from('automacao_mensagens')
      .select('*')
      .order('status');
    
    if (error) throw error;
    
    return (data || []).map(auto => ({
      id: auto.id,
      status: auto.status,
      titulo: auto.titulo,
      mensagem: auto.mensagem,
      ativo: auto.ativo,
      tempoEspera: auto.tempo_espera
    }));
  },

  async update(id: string, updates: Partial<AutomacaoMensagem>): Promise<AutomacaoMensagem> {
    const { data, error } = await supabase
      .from('automacao_mensagens')
      .update({
        titulo: updates.titulo,
        mensagem: updates.mensagem,
        ativo: updates.ativo,
        tempo_espera: updates.tempoEspera,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    
    return {
      id: data.id,
      status: data.status,
      titulo: data.titulo,
      mensagem: data.mensagem,
      ativo: data.ativo,
      tempoEspera: data.tempo_espera
    };
  }
};