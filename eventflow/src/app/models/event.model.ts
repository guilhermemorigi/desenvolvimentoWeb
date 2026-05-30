export type EventCategory =
  | 'tecnologia'
  | 'musica'
  | 'esportes'
  | 'cultura'
  | 'negocios'
  | 'educacao'
  | 'outros';
export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  address: string;
  category: EventCategory;
  capacity: number;
  registeredCount: number;
  organizer: string;
  status: EventStatus;
  price: number;
  createdAt: string;
}

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  tecnologia: 'Tecnologia',
  musica: 'Música',
  esportes: 'Esportes',
  cultura: 'Cultura',
  negocios: 'Negócios',
  educacao: 'Educação',
  outros: 'Outros',
};

export const STATUS_LABELS: Record<EventStatus, string> = {
  upcoming: 'Em breve',
  ongoing: 'Em andamento',
  completed: 'Concluído',
  cancelled: 'Cancelado',
};
