import {
  CATEGORY_LABELS,
  Event,
  STATUS_LABELS,
} from '../../models/event.model';
import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { EventService } from '../../services/event.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  events: Event[] = [];
  featuredEvents: Event[] = [];
  categoryLabels = CATEGORY_LABELS;
  statusLabels = STATUS_LABELS;

  stats = { total: 0, upcoming: 0, participants: 0, categories: 0 };

  categories = [
    { key: 'tecnologia', label: 'Tecnologia', icon: '💻' },
    { key: 'musica', label: 'Música', icon: '🎵' },
    { key: 'esportes', label: 'Esportes', icon: '⚽' },
    { key: 'cultura', label: 'Cultura', icon: '🎭' },
    { key: 'negocios', label: 'Negócios', icon: '💼' },
    { key: 'educacao', label: 'Educação', icon: '📚' },
  ];

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.eventService.getEvents().subscribe((events) => {
      this.events = events;
      this.featuredEvents = events
        .filter((e) => e.status === 'upcoming')
        .slice(0, 3);
      const categories = new Set(events.map((e) => e.category));
      this.stats = {
        total: events.length,
        upcoming: events.filter((e) => e.status === 'upcoming').length,
        participants: events.reduce((s, e) => s + e.registeredCount, 0),
        categories: categories.size,
      };
    });
  }

  occupancyPercent(event: Event): number {
    return Math.round((event.registeredCount / event.capacity) * 100);
  }
}
