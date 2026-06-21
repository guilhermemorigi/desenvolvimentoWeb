import {
  CATEGORY_LABELS,
  Event,
  EventCategory,
  EventStatus,
  STATUS_LABELS,
} from '../../../models/event.model';
import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { EventService } from '../../../services/event.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss'],
})
export class EventListComponent implements OnInit {
  allEvents: Event[] = [];
  filteredEvents: Event[] = [];
  categoryLabels = CATEGORY_LABELS;
  statusLabels = STATUS_LABELS;

  search = '';
  selectedCategory = '';
  selectedStatus = '';

  categories = Object.entries(CATEGORY_LABELS).map(([key, label]) => ({
    key,
    label,
  }));
  statuses = Object.entries(STATUS_LABELS).map(([key, label]) => ({
    key,
    label,
  }));

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.eventService.getEvents().subscribe((events) => {
      this.allEvents = events;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredEvents = this.allEvents.filter((e) => {
      const matchSearch =
        !this.search ||
        e.title.toLowerCase().includes(this.search.toLowerCase()) ||
        e.location.toLowerCase().includes(this.search.toLowerCase()) ||
        e.organizer.toLowerCase().includes(this.search.toLowerCase());
      const matchCat =
        !this.selectedCategory || e.category === this.selectedCategory;
      const matchStatus =
        !this.selectedStatus || e.status === this.selectedStatus;
      return matchSearch && matchCat && matchStatus;
    });
  }

  clearFilters(): void {
    this.search = '';
    this.selectedCategory = '';
    this.selectedStatus = '';
    this.applyFilters();
  }

  occupancyPercent(event: Event): number {
    return Math.round((event.registeredCount / event.capacity) * 100);
  }

  deleteEvent(id: number, title: string): void {
    if (confirm(`Deseja excluir o evento "${title}"?`)) {
      this.eventService.deleteEvent(id).subscribe(() => this.loadEvents());
    }
  }
}
