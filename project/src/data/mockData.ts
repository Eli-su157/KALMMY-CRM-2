import { Atendente, Venda, Lead, AutomacaoMensagem } from '../types';
import { Usuario } from '../types';

export const atendentes: Atendente[] = [
  {
    id: '1',
    nome: 'Maria Silva',
    email: 'maria@empresa.com',
    telefone: '(11) 99999-1111',
    meta: 50,
    ativo: true
  },
  {
    id: '2',
    nome: 'Ana Costa',
    email: 'ana@empresa.com',
    telefone: '(11) 99999-2222',
    meta: 50,
    ativo: true
  },
  {
    id: '3',
    nome: 'Julia Santos',
    email: 'julia@empresa.com',
    telefone: '(11) 99999-3333',
    meta: 40,
    ativo: true
  }
];

export const vendas: Venda[] = [
  {
    id: '1',
    data: '2025-01-10',
    atendenteId: '1',
    nomeAtendente: 'Maria Silva',
    nomeCliente: 'Cliente A',
    produto: '3 potes',
    valor: 150,
    formaPagamento: 'Pix',
    status: 'Confirmada'
  },
  {
    id: '2',
    data: '2025-01-10',
    atendenteId: '2',
    nomeAtendente: 'Ana Costa',
    nomeCliente: 'Cliente B',
    produto: '6 potes',
    valor: 280,
    formaPagamento: 'Cartão',
    status: 'Confirmada'
  },
  {
    id: '3',
    data: '2025-01-09',
    atendenteId: '1',
    nomeAtendente: 'Maria Silva',
    nomeCliente: 'Cliente C',
    produto: '1 pote',
    valor: 60,
    formaPagamento: 'Pix',
    status: 'Confirmada'
  },
  {
    id: '4',
    data: '2025-01-09',
    atendenteId: '3',
    nomeAtendente: 'Julia Santos',
    nomeCliente: 'Cliente D',
    produto: '3 potes',
    valor: 150,
    formaPagamento: 'Boleto',
    status: 'Pendente'
  }
];

export const leads: Lead[] = [
  {
    id: '1',
    nomeCliente: 'João Pedro',
    telefone: '(11) 98888-1111',
    email: 'joao@email.com',
    produto: '3 potes',
    valor: 150,
    status: 'Pix Gerado',
    dataStatus: '2025-01-10T10:30:00',
    atendenteId: '1',
    nomeAtendente: 'Maria Silva',
    proximaAcao: 'Lembrete de pagamento em 2h'
  },
  {
    id: '2',
    nomeCliente: 'Carla Mendes',
    telefone: '(11) 98888-2222',
    email: 'carla@email.com',
    produto: '6 potes',
    valor: 280,
    status: 'Carrinho Abandonado',
    dataStatus: '2025-01-10T08:15:00',
    atendenteId: '2',
    nomeAtendente: 'Ana Costa',
    proximaAcao: 'Mensagem de recuperação enviada'
  },
  {
    id: '3',
    nomeCliente: 'Roberto Lima',
    telefone: '(11) 98888-3333',
    email: 'roberto@email.com',
    produto: '1 pote',
    valor: 60,
    status: 'Cartão Recusado',
    dataStatus: '2025-01-10T14:20:00',
    atendenteId: '3',
    nomeAtendente: 'Julia Santos',
    proximaAcao: 'Contato manual necessário'
  },
  {
    id: '4',
    nomeCliente: 'Fernanda Alves',
    telefone: '(11) 98888-4444',
    email: 'fernanda@email.com',
    produto: '3 potes',
    valor: 150,
    status: 'Pix Pago',
    dataStatus: '2025-01-10T11:45:00',
    atendenteId: '1',
    nomeAtendente: 'Maria Silva',
    proximaAcao: 'Boas-vindas enviadas'
  }
];

export const automacoesMensagens: AutomacaoMensagem[] = [
  {
    id: '1',
    status: 'Pix Gerado',
    titulo: 'Lembrete de Pagamento PIX',
    mensagem: 'Olá! Seu PIX foi gerado. Complete seu pagamento para garantir seu pedido: [LINK_PIX]',
    ativo: true,
    tempoEspera: 2
  },
  {
    id: '2',
    status: 'Carrinho Abandonado',
    titulo: 'Recuperação de Carrinho',
    mensagem: 'Ops! Você esqueceu de finalizar sua compra. Complete agora e ganhe 10% de desconto: [LINK_CARRINHO]',
    ativo: true,
    tempoEspera: 1
  },
  {
    id: '3',
    status: 'Pix Pago',
    titulo: 'Boas-vindas - Pagamento Confirmado',
    mensagem: 'Parabéns! Seu pagamento foi confirmado. Você receberá seu produto em até 3 dias úteis.',
    ativo: true,
    tempoEspera: 0
  },
  {
    id: '4',
    status: 'Cartão Pago',
    titulo: 'Boas-vindas - Pagamento Aprovado',
    mensagem: 'Perfeito! Seu cartão foi aprovado. Seu pedido já está sendo preparado para envio.',
    ativo: true,
    tempoEspera: 0
  }
];

export const usuarios: Usuario[] = [
  {
    id: 'admin1',
    nome: 'Administrador',
    email: 'admin@empresa.com',
    senha: 'admin123',
    tipo: 'admin',
    ativo: true
  },
  {
    id: 'user1',
    nome: 'Maria Silva',
    email: 'maria@empresa.com',
    senha: 'maria123',
    tipo: 'atendente',
    atendenteId: '1',
    ativo: true
  },
  {
    id: 'user2',
    nome: 'Ana Costa',
    email: 'ana@empresa.com',
    senha: 'ana123',
    tipo: 'atendente',
    atendenteId: '2',
    ativo: true
  },
  {
    id: 'user3',
    nome: 'Julia Santos',
    email: 'julia@empresa.com',
    senha: 'julia123',
    tipo: 'atendente',
    atendenteId: '3',
    ativo: true
  }
];