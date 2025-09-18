import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos do banco de dados
export interface Database {
  public: {
    Tables: {
      atendentes: {
        Row: {
          id: string;
          nome: string;
          email: string;
          telefone: string;
          meta: number;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          nome: string;
          email: string;
          telefone: string;
          meta?: number;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          nome?: string;
          email?: string;
          telefone?: string;
          meta?: number;
          ativo?: boolean;
          updated_at?: string;
        };
      };
      usuarios: {
        Row: {
          id: string;
          nome: string;
          email: string;
          senha: string;
          tipo: 'admin' | 'atendente';
          atendente_id: string | null;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          nome: string;
          email: string;
          senha: string;
          tipo: 'admin' | 'atendente';
          atendente_id?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          nome?: string;
          email?: string;
          senha?: string;
          tipo?: 'admin' | 'atendente';
          atendente_id?: string | null;
          ativo?: boolean;
          updated_at?: string;
        };
      };
      vendas: {
        Row: {
          id: string;
          data: string;
          atendente_id: string;
          nome_cliente: string;
          produto: '1 pote' | '3 potes' | '6 potes';
          valor: number;
          forma_pagamento: 'Pix' | 'Cartão' | 'Boleto' | 'Dinheiro';
          status: 'Confirmada' | 'Pendente' | 'Cancelada';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          data?: string;
          atendente_id: string;
          nome_cliente: string;
          produto: '1 pote' | '3 potes' | '6 potes';
          valor: number;
          forma_pagamento: 'Pix' | 'Cartão' | 'Boleto' | 'Dinheiro';
          status?: 'Confirmada' | 'Pendente' | 'Cancelada';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          data?: string;
          atendente_id?: string;
          nome_cliente?: string;
          produto?: '1 pote' | '3 potes' | '6 potes';
          valor?: number;
          forma_pagamento?: 'Pix' | 'Cartão' | 'Boleto' | 'Dinheiro';
          status?: 'Confirmada' | 'Pendente' | 'Cancelada';
          updated_at?: string;
        };
      };
      leads: {
        Row: {
          id: string;
          nome_cliente: string;
          telefone: string;
          email: string;
          produto: string;
          valor: number;
          status: 'Pix Gerado' | 'Pix Pago' | 'Cartão Pago' | 'Carrinho Abandonado' | 'Cartão Recusado';
          data_status: string;
          atendente_id: string;
          ultima_mensagem: string | null;
          proxima_acao: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          nome_cliente: string;
          telefone: string;
          email: string;
          produto: string;
          valor: number;
          status: 'Pix Gerado' | 'Pix Pago' | 'Cartão Pago' | 'Carrinho Abandonado' | 'Cartão Recusado';
          data_status?: string;
          atendente_id: string;
          ultima_mensagem?: string | null;
          proxima_acao?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          nome_cliente?: string;
          telefone?: string;
          email?: string;
          produto?: string;
          valor?: number;
          status?: 'Pix Gerado' | 'Pix Pago' | 'Cartão Pago' | 'Carrinho Abandonado' | 'Cartão Recusado';
          data_status?: string;
          atendente_id?: string;
          ultima_mensagem?: string | null;
          proxima_acao?: string | null;
          updated_at?: string;
        };
      };
      automacao_mensagens: {
        Row: {
          id: string;
          status: 'Pix Gerado' | 'Pix Pago' | 'Cartão Pago' | 'Carrinho Abandonado' | 'Cartão Recusado';
          titulo: string;
          mensagem: string;
          ativo: boolean;
          tempo_espera: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          status: 'Pix Gerado' | 'Pix Pago' | 'Cartão Pago' | 'Carrinho Abandonado' | 'Cartão Recusado';
          titulo: string;
          mensagem: string;
          ativo?: boolean;
          tempo_espera?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          status?: 'Pix Gerado' | 'Pix Pago' | 'Cartão Pago' | 'Carrinho Abandonado' | 'Cartão Recusado';
          titulo?: string;
          mensagem?: string;
          ativo?: boolean;
          tempo_espera?: number;
          updated_at?: string;
        };
      };
    };
  };
}