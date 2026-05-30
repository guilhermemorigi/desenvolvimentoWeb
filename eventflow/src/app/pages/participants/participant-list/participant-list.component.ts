import { ActivatedRoute, RouterLink } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { Event } from '../../../models/event.model';
import { EventService } from '../../../services/event.service';
import { Participant } from '../../../models/participant.model';
import { ParticipantService } from '../../../services/participant.service';

@Component({
  selector: 'app-participant-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './participant-list.component.html',
  styleUrls: ['./participant-list.component.scss'],
})
export class ParticipantListComponent implements OnInit {
  event: Event | null = null;
  participants: Participant[] = [];
  filtered: Participant[] = [];

  search = '';
  statusFilter = '';
  showForm = false;
  formSubmitted = false;
  registerForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    private participantService: ParticipantService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.eventService.getEventById(id) ?? null;

    this.participantService.getByEvent(id).subscribe((p) => {
      this.participants = p;
      this.applyFilters();
    });

    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });

    this.eventService.getEvents().subscribe((events) => {
      this.event = events.find((e) => e.id === id) ?? null;
    });
  }

  get rf() {
    return this.registerForm.controls;
  }

  applyFilters(): void {
    this.filtered = this.participants.filter((p) => {
      const matchSearch =
        !this.search ||
        p.name.toLowerCase().includes(this.search.toLowerCase()) ||
        p.email.toLowerCase().includes(this.search.toLowerCase());
      const matchStatus = !this.statusFilter || p.status === this.statusFilter;
      return matchSearch && matchStatus;
    });
  }

  submitRegister(): void {
    this.formSubmitted = true;
    if (this.registerForm.invalid || !this.event) return;
    this.participantService.register({
      ...this.registerForm.value,
      eventId: this.event.id,
    });
    this.registerForm.reset();
    this.formSubmitted = false;
    this.showForm = false;
  }

  updateStatus(id: number, status: Participant['status']): void {
    this.participantService.updateStatus(id, status);
  }

  remove(id: number, name: string): void {
    if (confirm(`Remover "${name}" da lista?`)) {
      this.participantService.remove(id);
    }
  }

  get counts() {
    return {
      confirmed: this.participants.filter((p) => p.status === 'confirmed')
        .length,
      pending: this.participants.filter((p) => p.status === 'pending').length,
      cancelled: this.participants.filter((p) => p.status === 'cancelled')
        .length,
    };
  }
}
