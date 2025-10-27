-- VetFlow CRM - Schema SQL de Inicialização
-- © 2024 VetFlow
-- Banco de Dados: PostgreSQL 15+

-- ==========================================
-- EXTENSÕES
-- ==========================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- Para busca full-text

-- ==========================================
-- TABELA: roles (Perfis de Usuário)
-- ==========================================
CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(50) NOT NULL UNIQUE,
  descricao TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: users (Usuários do Sistema)
-- ==========================================
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  role_id INTEGER REFERENCES roles(id) ON DELETE SET NULL,
  ativo BOOLEAN DEFAULT true,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: clientes (Tutores de Pets)
-- ==========================================
CREATE TABLE IF NOT EXISTS clientes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  cpf VARCHAR(14) UNIQUE,
  telefone VARCHAR(20),
  email VARCHAR(255),
  endereco TEXT,
  cidade VARCHAR(100),
  estado VARCHAR(2),
  cep VARCHAR(10),
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: pets
-- ==========================================
CREATE TABLE IF NOT EXISTS pets (
  id SERIAL PRIMARY KEY,
  cliente_id INTEGER REFERENCES clientes(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  especie VARCHAR(100),
  raca VARCHAR(100),
  sexo VARCHAR(10),
  cor VARCHAR(50),
  data_nascimento DATE,
  peso DECIMAL(5,2),
  microchip VARCHAR(50),
  observacoes TEXT,
  foto_url VARCHAR(500),
  ativo BOOLEAN DEFAULT true,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: veterinarios
-- ==========================================
CREATE TABLE IF NOT EXISTS veterinarios (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  nome VARCHAR(255) NOT NULL,
  crmv VARCHAR(20) NOT NULL UNIQUE,
  especialidade VARCHAR(100),
  telefone VARCHAR(20),
  email VARCHAR(255),
  ativo BOOLEAN DEFAULT true,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: consultas
-- ==========================================
CREATE TABLE IF NOT EXISTS consultas (
  id SERIAL PRIMARY KEY,
  pet_id INTEGER REFERENCES pets(id) ON DELETE CASCADE,
  veterinario_id INTEGER REFERENCES veterinarios(id) ON DELETE SET NULL,
  data_consulta TIMESTAMP NOT NULL,
  tipo VARCHAR(50) DEFAULT 'consulta',
  status VARCHAR(50) DEFAULT 'agendada',
  motivo TEXT,
  diagnostico TEXT,
  tratamento TEXT,
  observacoes TEXT,
  valor DECIMAL(10,2),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: vacinas
-- ==========================================
CREATE TABLE IF NOT EXISTS vacinas (
  id SERIAL PRIMARY KEY,
  pet_id INTEGER REFERENCES pets(id) ON DELETE CASCADE,
  tipo VARCHAR(255) NOT NULL,
  fabricante VARCHAR(100),
  lote VARCHAR(50),
  data_prevista DATE,
  data_aplicacao DATE,
  aplicada_por INTEGER REFERENCES veterinarios(id) ON DELETE SET NULL,
  proxima_dose DATE,
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: exames
-- ==========================================
CREATE TABLE IF NOT EXISTS exames (
  id SERIAL PRIMARY KEY,
  consulta_id INTEGER REFERENCES consultas(id) ON DELETE CASCADE,
  tipo VARCHAR(100) NOT NULL,
  resultado TEXT,
  arquivo_url VARCHAR(500),
  data_realizacao DATE,
  laboratorio VARCHAR(255),
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: prescricoes
-- ==========================================
CREATE TABLE IF NOT EXISTS prescricoes (
  id SERIAL PRIMARY KEY,
  consulta_id INTEGER REFERENCES consultas(id) ON DELETE CASCADE,
  medicamento VARCHAR(255) NOT NULL,
  dosagem VARCHAR(100),
  frequencia VARCHAR(100),
  duracao VARCHAR(100),
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: pagamentos
-- ==========================================
CREATE TABLE IF NOT EXISTS pagamentos (
  id SERIAL PRIMARY KEY,
  consulta_id INTEGER REFERENCES consultas(id) ON DELETE CASCADE,
  cliente_id INTEGER REFERENCES clientes(id) ON DELETE CASCADE,
  valor DECIMAL(10,2) NOT NULL,
  metodo_pagamento VARCHAR(50),
  status VARCHAR(50) DEFAULT 'pendente',
  data_pagamento TIMESTAMP,
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: mensagens (Chat/N8n/IA)
-- ==========================================
CREATE TABLE IF NOT EXISTS mensagens (
  id SERIAL PRIMARY KEY,
  cliente_id INTEGER REFERENCES clientes(id) ON DELETE CASCADE,
  pet_id INTEGER REFERENCES pets(id) ON DELETE SET NULL,
  origem VARCHAR(50) NOT NULL, -- 'cliente', 'n8n', 'ai', 'sistema'
  tipo VARCHAR(50), -- 'texto', 'audio', 'imagem'
  mensagem TEXT NOT NULL,
  resposta TEXT,
  metadata JSONB,
  lida BOOLEAN DEFAULT false,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: notificacoes
-- ==========================================
CREATE TABLE IF NOT EXISTS notificacoes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  tipo VARCHAR(50) NOT NULL,
  titulo VARCHAR(255) NOT NULL,
  mensagem TEXT NOT NULL,
  lida BOOLEAN DEFAULT false,
  data_leitura TIMESTAMP,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA: logs (Auditoria)
-- ==========================================
CREATE TABLE IF NOT EXISTS logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  acao VARCHAR(100) NOT NULL,
  tabela VARCHAR(50),
  registro_id INTEGER,
  dados_anteriores JSONB,
  dados_novos JSONB,
  ip_address VARCHAR(45),
  user_agent TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- ÍNDICES PARA PERFORMANCE
-- ==========================================
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_clientes_cpf ON clientes(cpf);
CREATE INDEX IF NOT EXISTS idx_clientes_telefone ON clientes(telefone);
CREATE INDEX IF NOT EXISTS idx_pets_cliente_id ON pets(cliente_id);
CREATE INDEX IF NOT EXISTS idx_consultas_pet_id ON consultas(pet_id);
CREATE INDEX IF NOT EXISTS idx_consultas_data ON consultas(data_consulta);
CREATE INDEX IF NOT EXISTS idx_vacinas_pet_id ON vacinas(pet_id);
CREATE INDEX IF NOT EXISTS idx_mensagens_cliente_id ON mensagens(cliente_id);
CREATE INDEX IF NOT EXISTS idx_notificacoes_user_id ON notificacoes(user_id);
CREATE INDEX IF NOT EXISTS idx_logs_user_id ON logs(user_id);

-- Índice para busca full-text
CREATE INDEX IF NOT EXISTS idx_clientes_nome_trgm ON clientes USING gin(nome gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_pets_nome_trgm ON pets USING gin(nome gin_trgm_ops);

-- ==========================================
-- DADOS INICIAIS
-- ==========================================

-- Inserir roles padrão
INSERT INTO roles (nome, descricao) VALUES
  ('admin', 'Administrador do sistema com acesso total'),
  ('veterinario', 'Veterinário com acesso aos pacientes'),
  ('atendente', 'Atendente com acesso limitado'),
  ('tutor', 'Tutor de pet com acesso ao portal do cliente')
ON CONFLICT (nome) DO NOTHING;

-- ==========================================
-- TRIGGERS
-- ==========================================

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.atualizado_em = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Aplicar trigger nas tabelas relevantes
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clientes_updated_at BEFORE UPDATE ON clientes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pets_updated_at BEFORE UPDATE ON pets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_veterinarios_updated_at BEFORE UPDATE ON veterinarios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_consultas_updated_at BEFORE UPDATE ON consultas
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==========================================
-- COMENTÁRIOS
-- ==========================================
COMMENT ON TABLE clientes IS 'Tutores dos pets - clientes da clínica';
COMMENT ON TABLE pets IS 'Animais de estimação cadastrados';
COMMENT ON TABLE consultas IS 'Consultas veterinárias agendadas e realizadas';
COMMENT ON TABLE vacinas IS 'Controle de vacinação dos pets';
COMMENT ON TABLE mensagens IS 'Mensagens do chat, N8n e IA';
COMMENT ON TABLE logs IS 'Log de auditoria de todas as ações do sistema';

