/*
  # Criação do esquema inicial do KALMMY - CRM

  1. Novas Tabelas
    - `atendentes` - Dados dos atendentes/vendedores
    - `vendas` - Registro de todas as vendas
    - `leads` - Gestão de leads e oportunidades
    - `automacao_mensagens` - Configuração de mensagens automáticas
    - `usuarios` - Sistema de autenticação

  2. Segurança
    - Habilitar RLS em todas as tabelas
    - Políticas de acesso baseadas em autenticação
    - Controle de acesso por tipo de usuário
*/

-- Tabela de atendentes
CREATE TABLE IF NOT EXISTS atendentes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  email text UNIQUE NOT NULL,
  telefone text NOT NULL,
  meta integer NOT NULL DEFAULT 50,
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tabela de usuários para autenticação
CREATE TABLE IF NOT EXISTS usuarios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  email text UNIQUE NOT NULL,
  senha text NOT NULL,
  tipo text NOT NULL CHECK (tipo IN ('admin', 'atendente')),
  atendente_id uuid REFERENCES atendentes(id),
  ativo boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tabela de vendas
CREATE TABLE IF NOT EXISTS vendas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  data date NOT NULL DEFAULT CURRENT_DATE,
  atendente_id uuid NOT NULL REFERENCES atendentes(id),
  nome_cliente text NOT NULL,
  produto text NOT NULL CHECK (produto IN ('1 pote', '3 potes', '6 potes')),
  valor decimal(10,2) NOT NULL,
  forma_pagamento text NOT NULL CHECK (forma_pagamento IN ('Pix', 'Cartão', 'Boleto', 'Dinheiro')),
  status text NOT NULL DEFAULT 'Confirmada' CHECK (status IN ('Confirmada', 'Pendente', 'Cancelada')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tabela de leads
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome_cliente text NOT NULL,
  telefone text NOT NULL,
  email text NOT NULL,
  produto text NOT NULL,
  valor decimal(10,2) NOT NULL,
  status text NOT NULL CHECK (status IN ('Pix Gerado', 'Pix Pago', 'Cartão Pago', 'Carrinho Abandonado', 'Cartão Recusado')),
  data_status timestamptz DEFAULT now(),
  atendente_id uuid NOT NULL REFERENCES atendentes(id),
  ultima_mensagem text,
  proxima_acao text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tabela de automação de mensagens
CREATE TABLE IF NOT EXISTS automacao_mensagens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  status text NOT NULL CHECK (status IN ('Pix Gerado', 'Pix Pago', 'Cartão Pago', 'Carrinho Abandonado', 'Cartão Recusado')),
  titulo text NOT NULL,
  mensagem text NOT NULL,
  ativo boolean DEFAULT true,
  tempo_espera integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE atendentes ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendas ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE automacao_mensagens ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança para atendentes
CREATE POLICY "Atendentes podem ver todos os atendentes"
  ON atendentes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Apenas admins podem modificar atendentes"
  ON atendentes FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.tipo = 'admin'
      AND usuarios.ativo = true
    )
  );

-- Políticas de segurança para usuários
CREATE POLICY "Usuários podem ver próprios dados"
  ON usuarios FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Apenas admins podem gerenciar usuários"
  ON usuarios FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.tipo = 'admin'
      AND usuarios.ativo = true
    )
  );

-- Políticas de segurança para vendas
CREATE POLICY "Admins podem ver todas as vendas"
  ON vendas FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.tipo = 'admin'
      AND usuarios.ativo = true
    )
  );

CREATE POLICY "Atendentes podem ver suas próprias vendas"
  ON vendas FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.atendente_id = vendas.atendente_id
      AND usuarios.ativo = true
    )
  );

CREATE POLICY "Usuários autenticados podem inserir vendas"
  ON vendas FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.ativo = true
    )
  );

-- Políticas de segurança para leads
CREATE POLICY "Admins podem ver todos os leads"
  ON leads FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.tipo = 'admin'
      AND usuarios.ativo = true
    )
  );

CREATE POLICY "Atendentes podem ver seus próprios leads"
  ON leads FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.atendente_id = leads.atendente_id
      AND usuarios.ativo = true
    )
  );

CREATE POLICY "Usuários autenticados podem gerenciar leads"
  ON leads FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.ativo = true
    )
  );

-- Políticas de segurança para automação
CREATE POLICY "Apenas admins podem gerenciar automação"
  ON automacao_mensagens FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM usuarios 
      WHERE usuarios.id = auth.uid() 
      AND usuarios.tipo = 'admin'
      AND usuarios.ativo = true
    )
  );

-- Inserir dados iniciais
INSERT INTO atendentes (id, nome, email, telefone, meta, ativo) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Maria Silva', 'maria@empresa.com', '(11) 99999-1111', 50, true),
  ('550e8400-e29b-41d4-a716-446655440002', 'Ana Costa', 'ana@empresa.com', '(11) 99999-2222', 50, true),
  ('550e8400-e29b-41d4-a716-446655440003', 'Julia Santos', 'julia@empresa.com', '(11) 99999-3333', 40, true);

INSERT INTO usuarios (id, nome, email, senha, tipo, atendente_id, ativo) VALUES
  ('550e8400-e29b-41d4-a716-446655440010', 'Administrador', 'admin@empresa.com', 'admin123', 'admin', null, true),
  ('550e8400-e29b-41d4-a716-446655440011', 'Maria Silva', 'maria@empresa.com', 'maria123', 'atendente', '550e8400-e29b-41d4-a716-446655440001', true),
  ('550e8400-e29b-41d4-a716-446655440012', 'Ana Costa', 'ana@empresa.com', 'ana123', 'atendente', '550e8400-e29b-41d4-a716-446655440002', true),
  ('550e8400-e29b-41d4-a716-446655440013', 'Julia Santos', 'julia@empresa.com', 'julia123', 'atendente', '550e8400-e29b-41d4-a716-446655440003', true);

INSERT INTO vendas (data, atendente_id, nome_cliente, produto, valor, forma_pagamento, status) VALUES
  ('2025-01-10', '550e8400-e29b-41d4-a716-446655440001', 'Cliente A', '3 potes', 150.00, 'Pix', 'Confirmada'),
  ('2025-01-10', '550e8400-e29b-41d4-a716-446655440002', 'Cliente B', '6 potes', 280.00, 'Cartão', 'Confirmada'),
  ('2025-01-09', '550e8400-e29b-41d4-a716-446655440001', 'Cliente C', '1 pote', 60.00, 'Pix', 'Confirmada'),
  ('2025-01-09', '550e8400-e29b-41d4-a716-446655440003', 'Cliente D', '3 potes', 150.00, 'Boleto', 'Pendente');

INSERT INTO leads (nome_cliente, telefone, email, produto, valor, status, atendente_id, proxima_acao) VALUES
  ('João Pedro', '(11) 98888-1111', 'joao@email.com', '3 potes', 150.00, 'Pix Gerado', '550e8400-e29b-41d4-a716-446655440001', 'Lembrete de pagamento em 2h'),
  ('Carla Mendes', '(11) 98888-2222', 'carla@email.com', '6 potes', 280.00, 'Carrinho Abandonado', '550e8400-e29b-41d4-a716-446655440002', 'Mensagem de recuperação enviada'),
  ('Roberto Lima', '(11) 98888-3333', 'roberto@email.com', '1 pote', 60.00, 'Cartão Recusado', '550e8400-e29b-41d4-a716-446655440003', 'Contato manual necessário'),
  ('Fernanda Alves', '(11) 98888-4444', 'fernanda@email.com', '3 potes', 150.00, 'Pix Pago', '550e8400-e29b-41d4-a716-446655440001', 'Boas-vindas enviadas');

INSERT INTO automacao_mensagens (status, titulo, mensagem, ativo, tempo_espera) VALUES
  ('Pix Gerado', 'Lembrete de Pagamento PIX', 'Olá! Seu PIX foi gerado. Complete seu pagamento para garantir seu pedido: [LINK_PIX]', true, 2),
  ('Carrinho Abandonado', 'Recuperação de Carrinho', 'Ops! Você esqueceu de finalizar sua compra. Complete agora e ganhe 10% de desconto: [LINK_CARRINHO]', true, 1),
  ('Pix Pago', 'Boas-vindas - Pagamento Confirmado', 'Parabéns! Seu pagamento foi confirmado. Você receberá seu produto em até 3 dias úteis.', true, 0),
  ('Cartão Pago', 'Boas-vindas - Pagamento Aprovado', 'Perfeito! Seu cartão foi aprovado. Seu pedido já está sendo preparado para envio.', true, 0);