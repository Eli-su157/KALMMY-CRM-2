/*
  # Inserir usuários iniciais do sistema

  1. Dados inseridos
    - Administrador principal
    - Usuários atendentes vinculados aos atendentes existentes
  
  2. Segurança
    - Senhas em texto simples para demonstração
    - Em produção, usar hash de senhas
    
  3. Vinculação
    - Usuários atendentes vinculados aos respectivos atendentes
*/

-- Inserir usuários iniciais
INSERT INTO usuarios (id, nome, email, senha, tipo, atendente_id, ativo) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'Administrador', 'admin@empresa.com', 'admin123', 'admin', NULL, true),
  ('550e8400-e29b-41d4-a716-446655440001', 'Maria Silva', 'maria@empresa.com', 'maria123', 'atendente', '550e8400-e29b-41d4-a716-446655440010', true),
  ('550e8400-e29b-41d4-a716-446655440002', 'Ana Costa', 'ana@empresa.com', 'ana123', 'atendente', '550e8400-e29b-41d4-a716-446655440011', true),
  ('550e8400-e29b-41d4-a716-446655440003', 'Julia Santos', 'julia@empresa.com', 'julia123', 'atendente', '550e8400-e29b-41d4-a716-446655440012', true)
ON CONFLICT (email) DO UPDATE SET
  nome = EXCLUDED.nome,
  senha = EXCLUDED.senha,
  tipo = EXCLUDED.tipo,
  atendente_id = EXCLUDED.atendente_id,
  ativo = EXCLUDED.ativo,
  updated_at = now();