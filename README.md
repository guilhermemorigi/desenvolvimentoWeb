# EventFlow

Plataforma de gerenciamento de eventos com frontend Angular e backend Node.js/Express.

## Estrutura do projeto

```
DesenvolvimentoWeb/
├── eventflow/           # Frontend Angular 17
└── eventflow-backend/   # Backend Node.js + Express + SQLite
```

## Tecnologias

**Frontend**
- Angular 17 (standalone components, lazy loading)
- TypeScript
- Reactive Forms
- HttpClient

**Backend**
- Node.js + Express
- SQLite via `better-sqlite3`
- CORS configurado para `localhost:4200`

## Como rodar

> Inicie o backend antes do frontend.

**Backend** (porta 3000)
```bash
cd eventflow-backend
npm install
npm start          # produção
npm run dev        # desenvolvimento com hot reload (nodemon)
```

**Frontend** (porta 4200)
```bash
cd eventflow
npm install
npm start
```

Acesse em: [http://localhost:4200](http://localhost:4200)

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/events` | Listar eventos (`?category=`, `?status=`, `?search=`) |
| GET | `/api/events/:id` | Buscar evento por ID |
| POST | `/api/events` | Criar evento |
| PUT | `/api/events/:id` | Editar evento |
| DELETE | `/api/events/:id` | Excluir evento |
| GET | `/api/participants/event/:id` | Participantes de um evento |
| POST | `/api/participants` | Inscrever participante |
| PUT | `/api/participants/:id/status` | Atualizar status do participante |
| DELETE | `/api/participants/:id` | Remover participante |

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Home com destaques e categorias |
| `/eventos` | Lista com filtros por categoria e status |
| `/eventos/novo` | Formulário de criação |
| `/eventos/:id` | Detalhes e inscrição |
| `/eventos/:id/editar` | Edição do evento |
| `/eventos/:id/participantes` | Gestão de participantes |
