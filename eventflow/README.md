# EventFlow

Plataforma frontend de gerenciamento de eventos desenvolvida em Angular 17.

## Funcionalidades

- **Home** — visão geral com estatísticas, eventos em destaque e categorias
- **Lista de eventos** — busca e filtros por categoria e status
- **Cadastro de evento** — formulário completo com validação
- **Detalhe do evento** — informações completas, barra de ocupação e inscrição inline
- **Edição de evento** — mesmo formulário reutilizado via rota separada
- **Lista de participantes** — tabela com busca, filtros e ações de status por participante

> Os dados são mantidos em memória (sem backend). Ao recarregar a página, as alterações são perdidas.

## Pré-requisitos

- Node.js 20.x
- npm 10.x

## Como rodar

```bash
cd eventflow
npm start
```

Acesse em: **http://localhost:4200**

O servidor recarrega automaticamente ao salvar arquivos.

## Outros comandos

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento na porta 4200 |
| `npm run build` | Gera o build de produção em `dist/eventflow/` |
| `npm run watch` | Build contínuo em modo development |

## Estrutura do projeto

```
src/app/
├── models/
│   ├── event.model.ts          # Interface Event + tipos e labels
│   └── participant.model.ts    # Interface Participant
├── services/
│   ├── event.service.ts        # CRUD de eventos (BehaviorSubject)
│   └── participant.service.ts  # CRUD de participantes
├── components/
│   ├── navbar/                 # Barra de navegação (fixa, responsiva)
│   └── footer/                 # Rodapé
└── pages/
    ├── home/                   # Página inicial
    ├── events/
    │   ├── event-list/         # /eventos
    │   ├── event-form/         # /eventos/novo  |  /eventos/:id/editar
    │   └── event-detail/       # /eventos/:id
    └── participants/
        └── participant-list/   # /eventos/:id/participantes
```

## Rotas

| Rota | Página |
|---|---|
| `/` | Home |
| `/eventos` | Lista de eventos |
| `/eventos/novo` | Criar evento |
| `/eventos/:id` | Detalhe do evento |
| `/eventos/:id/editar` | Editar evento |
| `/eventos/:id/participantes` | Participantes do evento |

## Stack

- **Angular 17** — standalone components, lazy loading, reactive forms
- **RxJS** — BehaviorSubject para estado reativo nos serviços
- **SCSS** — estilos com CSS custom properties como design system
- **Google Fonts** — Inter
