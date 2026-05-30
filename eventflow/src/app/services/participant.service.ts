import { BehaviorSubject, Observable, map } from 'rxjs';

import { EventService } from './event.service';
import { Injectable } from '@angular/core';
import { Participant } from '../models/participant.model';

@Injectable({ providedIn: 'root' })
export class ParticipantService {
  private participants: Participant[] = [
    {
      id: 1,
      eventId: 1,
      name: 'Ana Silva',
      email: 'ana.silva@email.com',
      phone: '(11) 98765-4321',
      registeredAt: '2026-02-10',
      status: 'confirmed',
    },
    {
      id: 2,
      eventId: 1,
      name: 'Carlos Mendes',
      email: 'carlos.mendes@email.com',
      phone: '(11) 91234-5678',
      registeredAt: '2026-02-12',
      status: 'confirmed',
    },
    {
      id: 3,
      eventId: 1,
      name: 'Mariana Costa',
      email: 'mariana.costa@email.com',
      phone: '(21) 99876-5432',
      registeredAt: '2026-02-15',
      status: 'pending',
    },
    {
      id: 4,
      eventId: 1,
      name: 'Roberto Lima',
      email: 'roberto.lima@email.com',
      phone: '(11) 97654-3210',
      registeredAt: '2026-02-18',
      status: 'confirmed',
    },
    {
      id: 5,
      eventId: 1,
      name: 'Fernanda Rocha',
      email: 'fernanda.r@email.com',
      phone: '(11) 96543-2109',
      registeredAt: '2026-02-20',
      status: 'cancelled',
    },
    {
      id: 6,
      eventId: 2,
      name: 'Pedro Oliveira',
      email: 'pedro.oliveira@email.com',
      phone: '(41) 98765-1234',
      registeredAt: '2026-03-01',
      status: 'confirmed',
    },
    {
      id: 7,
      eventId: 2,
      name: 'Luciana Santos',
      email: 'lu.santos@email.com',
      phone: '(41) 97654-2345',
      registeredAt: '2026-03-05',
      status: 'confirmed',
    },
    {
      id: 8,
      eventId: 3,
      name: 'Julia Fernandes',
      email: 'julia.f@email.com',
      phone: '(11) 97654-3210',
      registeredAt: '2026-03-20',
      status: 'confirmed',
    },
    {
      id: 9,
      eventId: 4,
      name: 'Diego Alves',
      email: 'diego.alves@email.com',
      phone: '(11) 95432-1098',
      registeredAt: '2026-04-10',
      status: 'confirmed',
    },
    {
      id: 10,
      eventId: 4,
      name: 'Camila Torres',
      email: 'camila.t@email.com',
      phone: '(11) 94321-0987',
      registeredAt: '2026-04-12',
      status: 'pending',
    },
  ];

  private subject = new BehaviorSubject<Participant[]>(this.participants);

  constructor(private eventService: EventService) {}

  getByEvent(eventId: number): Observable<Participant[]> {
    return this.subject.pipe(
      map((all) => all.filter((p) => p.eventId === eventId)),
    );
  }

  register(
    data: Omit<Participant, 'id' | 'registeredAt' | 'status'>,
  ): Participant {
    const p: Participant = {
      ...data,
      id: this.nextId(),
      registeredAt: new Date().toISOString().split('T')[0],
      status: 'pending',
    };
    this.participants = [...this.participants, p];
    this.subject.next(this.participants);
    const ev = this.eventService.getEventById(data.eventId);
    if (ev)
      this.eventService.updateEvent(ev.id, {
        registeredCount: ev.registeredCount + 1,
      });
    return p;
  }

  updateStatus(id: number, status: Participant['status']): void {
    const i = this.participants.findIndex((p) => p.id === id);
    if (i !== -1) {
      this.participants[i] = { ...this.participants[i], status };
      this.subject.next([...this.participants]);
    }
  }

  remove(id: number): void {
    const p = this.participants.find((x) => x.id === id);
    if (!p) return;
    this.participants = this.participants.filter((x) => x.id !== id);
    this.subject.next(this.participants);
    const ev = this.eventService.getEventById(p.eventId);
    if (ev && ev.registeredCount > 0) {
      this.eventService.updateEvent(ev.id, {
        registeredCount: ev.registeredCount - 1,
      });
    }
  }

  private nextId(): number {
    return this.participants.length > 0
      ? Math.max(...this.participants.map((p) => p.id)) + 1
      : 1;
  }
}
