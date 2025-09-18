export interface Atendente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  meta: number;
  ativo: boolean;
}

export interface Venda {
  id: string;
  data: string;
  atendenteId: string;
  nomeAtendente: string;
  nomeCliente: string;
  produto: '1 pote' | '3 potes' | '6 potes';
  valor: number;
  formaPagamento: 'Pix' | 'Cartão' | 'Boleto' | 'Dinheiro';
  status: 'Confirmada' | 'Pendente' | 'Cancelada';
}

export interface Lead {
  id: string;
  nomeCliente: string;
  telefone: string;
  email: string;
  produto: string;
  valor: number;
  status: 'Pix Gerado' | 'Pix Pago' | 'Cartão Pago' | 'Carrinho Abandonado' | 'Cartão Recusado';
  dataStatus: string;
  atendenteId: string;
  nomeAtendente: string;
  ultimaMensagem?: string;
  proximaAcao?: string;
}

export interface Comissao {
  atendenteId: string;
  nomeAtendente: string;
  vendas: number;
  valorTotal: number;
  comissaoBasica: number;
  bonusMeta: number;
  comissaoTotal: number;
  meta: number;
  percentualMeta: number;
}

export interface RelatorioVendas {
  periodo: 'Diário' | 'Semanal' | 'Mensal';
  dataInicio: string;
  dataFim: string;
  totalVendas: number;
  valorTotal: number;
  ticketMedio: number;
  vendasPorAtendente: { nome: string; vendas: number; valor: number }[];
  vendasPorProduto: { produto: string; quantidade: number; valor: number }[];
}

export interface AutomacaoMensagem {
  id: string;
  status: Lead['status'];
  titulo: string;
  mensagem: string;
  ativo: boolean;
  tempoEspera: number; // em horas
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string;
  tipo: 'admin' | 'atendente';
  atendenteId?: string; // Para vincular com o atendente
  ativo: boolean;
}

export interface AuthContextType {
  usuario: Usuario | null;
  login: (email: string, senha: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
  isAtendente: boolean;
}