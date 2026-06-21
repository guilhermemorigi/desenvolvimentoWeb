-- Execute este script no DBeaver para criar o banco e a tabela
-- 1. Primeiro crie o banco de dados (se ainda não existir):
--    CREATE DATABASE crud_eventos;

-- 2. Conecte no banco crud_eventos e execute o restante:

CREATE TABLE IF NOT EXISTS events (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  date        DATE NOT NULL,
  location    VARCHAR(255) NOT NULL,
  category    VARCHAR(100) NOT NULL DEFAULT 'outros',
  capacity    INTEGER NOT NULL DEFAULT 0,
  price       NUMERIC(10, 2) NOT NULL DEFAULT 0,
  status      VARCHAR(50) NOT NULL DEFAULT 'upcoming',
  created_at  TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Dados de exemplo
INSERT INTO events (title, description, date, location, category, capacity, price, status) VALUES
  ('Angular Summit 2026', 'O maior evento de Angular do Brasil.', '2026-07-15', 'Centro de Convenções SP', 'tecnologia', 500, 150.00, 'upcoming'),
  ('Festival de Jazz de Curitiba', 'Três dias de jazz ao vivo.', '2026-08-20', 'Parque Barigui', 'musica', 2000, 80.00, 'upcoming'),
  ('Workshop de UX Design', 'Workshop prático de 1 dia.', '2026-05-25', 'Espaço Coworking Centro', 'educacao', 30, 200.00, 'completed');
