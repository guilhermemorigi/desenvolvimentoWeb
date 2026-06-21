const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'eventflow.db'));

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    location TEXT NOT NULL,
    address TEXT,
    category TEXT NOT NULL,
    capacity INTEGER NOT NULL,
    registeredCount INTEGER DEFAULT 0,
    organizer TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'upcoming',
    price REAL DEFAULT 0,
    createdAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS participants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    eventId INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    registeredAt TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE
  );
`);

const eventCount = db.prepare('SELECT COUNT(*) as count FROM events').get();

if (eventCount.count === 0) {
  const insertEvent = db.prepare(`
    INSERT INTO events (title, description, date, time, location, address, category, capacity, registeredCount, organizer, status, price, createdAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const events = [
    ['Angular Summit 2026', 'O maior evento de Angular do Brasil! Venha aprender sobre as últimas novidades do framework com palestrantes renomados de todo o mundo. Dois dias de palestras, workshops e networking com a comunidade.', '2026-06-15', '09:00', 'Centro de Convenções Anhembi', 'Av. Olavo Fontoura, 1209 - São Paulo, SP', 'tecnologia', 500, 342, 'Tech Community Brasil', 'upcoming', 150, '2026-01-10'],
    ['Festival de Jazz de Curitiba', 'Três dias de jazz ao vivo com artistas nacionais e internacionais. Uma celebração da música instrumental em um dos parques mais bonitos do Brasil.', '2026-07-20', '18:00', 'Parque Barigui', 'Av. Cândido Hartmann - Curitiba, PR', 'musica', 2000, 1534, 'Festival Cultural PR', 'upcoming', 80, '2026-02-01'],
    ['Maratona Digital 2026', 'Hackathon de 48 horas para desenvolvedores, designers e empreendedores criarem soluções inovadoras. Prêmios de até R$ 50.000 para os melhores projetos.', '2026-06-05', '08:00', 'Hub de Inovação São Paulo', 'R. Augusta, 1200 - São Paulo, SP', 'tecnologia', 200, 198, 'StartupBR', 'upcoming', 0, '2026-03-15'],
    ['Corrida da Primavera', 'Corrida de rua de 10km pelos parques mais bonitos da cidade. Aberto para todos os níveis, com categorias por faixa etária e tempo.', '2026-09-22', '07:00', 'Parque Ibirapuera', 'Av. Pedro Álvares Cabral - São Paulo, SP', 'esportes', 1000, 450, 'Esporte e Vida', 'upcoming', 50, '2026-04-01'],
    ['Workshop de UX Design', 'Aprenda os fundamentos de UX Design em um workshop prático de 1 dia. Conteúdo hands-on com exercícios reais de pesquisa, prototipagem e testes de usabilidade.', '2026-05-25', '09:00', 'Espaço Coworking Centro', 'R. 7 de Setembro, 500 - Porto Alegre, RS', 'educacao', 30, 28, 'Design School Brasil', 'completed', 200, '2026-03-20'],
    ['Feira de Negócios e Startups', 'Conecte-se com investidores, parceiros e clientes potenciais. Mais de 100 expositores e painéis sobre empreendedorismo, inovação e finanças.', '2026-08-10', '10:00', 'Expo Center Norte', 'R. José Bernardo Pinto, 333 - São Paulo, SP', 'negocios', 3000, 1200, 'Business Hub Brasil', 'upcoming', 120, '2026-04-15'],
  ];

  for (const event of events) {
    insertEvent.run(...event);
  }

  const insertParticipant = db.prepare(`
    INSERT INTO participants (eventId, name, email, phone, registeredAt, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const participants = [
    [1, 'Ana Silva', 'ana.silva@email.com', '(11) 98765-4321', '2026-02-10', 'confirmed'],
    [1, 'Carlos Mendes', 'carlos.mendes@email.com', '(11) 91234-5678', '2026-02-12', 'confirmed'],
    [1, 'Mariana Costa', 'mariana.costa@email.com', '(21) 99876-5432', '2026-02-15', 'pending'],
    [1, 'Roberto Lima', 'roberto.lima@email.com', '(11) 97654-3210', '2026-02-18', 'confirmed'],
    [1, 'Fernanda Rocha', 'fernanda.r@email.com', '(11) 96543-2109', '2026-02-20', 'cancelled'],
    [2, 'Pedro Oliveira', 'pedro.oliveira@email.com', '(41) 98765-1234', '2026-03-01', 'confirmed'],
    [2, 'Luciana Santos', 'lu.santos@email.com', '(41) 97654-2345', '2026-03-05', 'confirmed'],
    [3, 'Julia Fernandes', 'julia.f@email.com', '(11) 97654-3210', '2026-03-20', 'confirmed'],
    [4, 'Diego Alves', 'diego.alves@email.com', '(11) 95432-1098', '2026-04-10', 'confirmed'],
    [4, 'Camila Torres', 'camila.t@email.com', '(11) 94321-0987', '2026-04-12', 'pending'],
  ];

  for (const p of participants) {
    insertParticipant.run(...p);
  }

  console.log('Database seeded with initial data.');
}

module.exports = db;
