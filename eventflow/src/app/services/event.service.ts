import { BehaviorSubject, Observable } from 'rxjs';

import { Event } from '../models/event.model';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EventService {
  private events: Event[] = [
    {
      id: 1,
      title: 'Angular Summit 2026',
      description:
        'O maior evento de Angular do Brasil! Venha aprender sobre as últimas novidades do framework com palestrantes renomados de todo o mundo. Dois dias de palestras, workshops e networking com a comunidade.',
      date: '2026-06-15',
      time: '09:00',
      location: 'Centro de Convenções Anhembi',
      address: 'Av. Olavo Fontoura, 1209 - São Paulo, SP',
      category: 'tecnologia',
      capacity: 500,
      registeredCount: 342,
      organizer: 'Tech Community Brasil',
      status: 'upcoming',
      price: 150,
      createdAt: '2026-01-10',
    },
    {
      id: 2,
      title: 'Festival de Jazz de Curitiba',
      description:
        'Três dias de jazz ao vivo com artistas nacionais e internacionais. Uma celebração da música instrumental em um dos parques mais bonitos do Brasil.',
      date: '2026-07-20',
      time: '18:00',
      location: 'Parque Barigui',
      address: 'Av. Cândido Hartmann - Curitiba, PR',
      category: 'musica',
      capacity: 2000,
      registeredCount: 1534,
      organizer: 'Festival Cultural PR',
      status: 'upcoming',
      price: 80,
      createdAt: '2026-02-01',
    },
    {
      id: 3,
      title: 'Maratona Digital 2026',
      description:
        'Hackathon de 48 horas para desenvolvedores, designers e empreendedores criarem soluções inovadoras. Prêmios de até R$ 50.000 para os melhores projetos.',
      date: '2026-06-05',
      time: '08:00',
      location: 'Hub de Inovação São Paulo',
      address: 'R. Augusta, 1200 - São Paulo, SP',
      category: 'tecnologia',
      capacity: 200,
      registeredCount: 198,
      organizer: 'StartupBR',
      status: 'upcoming',
      price: 0,
      createdAt: '2026-03-15',
    },
    {
      id: 4,
      title: 'Corrida da Primavera',
      description:
        'Corrida de rua de 10km pelos parques mais bonitos da cidade. Aberto para todos os níveis, com categorias por faixa etária e tempo.',
      date: '2026-09-22',
      time: '07:00',
      location: 'Parque Ibirapuera',
      address: 'Av. Pedro Álvares Cabral - São Paulo, SP',
      category: 'esportes',
      capacity: 1000,
      registeredCount: 450,
      organizer: 'Esporte e Vida',
      status: 'upcoming',
      price: 50,
      createdAt: '2026-04-01',
    },
    {
      id: 5,
      title: 'Workshop de UX Design',
      description:
        'Aprenda os fundamentos de UX Design em um workshop prático de 1 dia. Conteúdo hands-on com exercícios reais de pesquisa, prototipagem e testes de usabilidade.',
      date: '2026-05-25',
      time: '09:00',
      location: 'Espaço Coworking Centro',
      address: 'R. 7 de Setembro, 500 - Porto Alegre, RS',
      category: 'educacao',
      capacity: 30,
      registeredCount: 28,
      organizer: 'Design School Brasil',
      status: 'completed',
      price: 200,
      createdAt: '2026-03-20',
    },
    {
      id: 6,
      title: 'Feira de Negócios e Startups',
      description:
        'Conecte-se com investidores, parceiros e clientes potenciais. Mais de 100 expositores e painéis sobre empreendedorismo, inovação e finanças.',
      date: '2026-08-10',
      time: '10:00',
      location: 'Expo Center Norte',
      address: 'R. José Bernardo Pinto, 333 - São Paulo, SP',
      category: 'negocios',
      capacity: 3000,
      registeredCount: 1200,
      organizer: 'Business Hub Brasil',
      status: 'upcoming',
      price: 120,
      createdAt: '2026-04-15',
    },
  ];

  private eventsSubject = new BehaviorSubject<Event[]>(this.events);

  getEvents(): Observable<Event[]> {
    return this.eventsSubject.asObservable();
  }

  getEventById(id: number): Event | undefined {
    return this.events.find((e) => e.id === id);
  }

  createEvent(
    event: Omit<Event, 'id' | 'registeredCount' | 'createdAt'>,
  ): Event {
    const newEvent: Event = {
      ...event,
      id: this.nextId(),
      registeredCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    this.events = [...this.events, newEvent];
    this.eventsSubject.next(this.events);
    return newEvent;
  }

  updateEvent(id: number, updates: Partial<Event>): Event | null {
    const index = this.events.findIndex((e) => e.id === id);
    if (index === -1) return null;
    this.events[index] = { ...this.events[index], ...updates };
    this.eventsSubject.next([...this.events]);
    return this.events[index];
  }

  deleteEvent(id: number): boolean {
    const len = this.events.length;
    this.events = this.events.filter((e) => e.id !== id);
    this.eventsSubject.next(this.events);
    return this.events.length < len;
  }

  private nextId(): number {
    return this.events.length > 0
      ? Math.max(...this.events.map((e) => e.id)) + 1
      : 1;
  }
}
