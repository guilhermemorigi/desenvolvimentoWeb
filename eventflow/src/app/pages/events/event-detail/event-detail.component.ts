import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  CATEGORY_LABELS,
  Event,
  STATUS_LABELS,
} from '../../../models/event.model';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { EventService } from '../../../services/event.service';
import { Participant } from '../../../models/participant.model';
import { ParticipantService } from '../../../services/participant.service';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss'],
})
export class EventDetailComponent implements OnInit {
  event: Event | null = null;
  participants: Participant[] = [];
  categoryLabels = CATEGORY_LABELS;
  statusLabels = STATUS_LABELS;

  showRegisterForm = false;
  registerForm!: FormGroup;
  registerSubmitted = false;
  registerSuccess = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private participantService: ParticipantService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });

    this.loadEvent(id);
    this.loadParticipants(id);
  }

  private loadEvent(id: number): void {
    this.eventService.getEventById(id).subscribe({
      next: (event) => (this.event = event),
      error: () => this.router.navigate(['/eventos']),
    });
  }

  private loadParticipants(eventId: number): void {
    this.participantService
      .getByEvent(eventId)
      .subscribe((p) => (this.participants = p));
  }

  get rf() {
    return this.registerForm.controls;
  }

  occupancyPercent(): number {
    if (!this.event) return 0;
    return Math.round((this.event.registeredCount / this.event.capacity) * 100);
  }

  get spotsLeft(): number {
    if (!this.event) return 0;
    return this.event.capacity - this.event.registeredCount;
  }

  submitRegister(): void {
    this.registerSubmitted = true;
    if (this.registerForm.invalid || !this.event) return;

    this.participantService
      .register({ ...this.registerForm.value, eventId: this.event.id })
      .subscribe({
        next: () => {
          this.registerSuccess = true;
          this.registerForm.reset();
          this.registerSubmitted = false;
          this.loadParticipants(this.event!.id);
          this.loadEvent(this.event!.id);
          setTimeout(() => {
            this.registerSuccess = false;
            this.showRegisterForm = false;
          }, 3000);
        },
      });
  }

  deleteEvent(): void {
    if (!this.event) return;
    if (
      confirm(
        `Deseja excluir "${this.event.title}"? Esta ação não pode ser desfeita.`,
      )
    ) {
      this.eventService
        .deleteEvent(this.event.id)
        .subscribe(() => this.router.navigate(['/eventos']));
    }
  }
}
