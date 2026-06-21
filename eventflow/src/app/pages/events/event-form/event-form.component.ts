import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CATEGORY_LABELS } from '../../../models/event.model';
import { CommonModule } from '@angular/common';
import { EventService } from '../../../services/event.service';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.scss'],
})
export class EventFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  eventId: number | null = null;
  submitted = false;

  categories = Object.entries(CATEGORY_LABELS).map(([key, label]) => ({
    key,
    label,
  }));

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      date: ['', Validators.required],
      time: ['', Validators.required],
      location: ['', Validators.required],
      address: ['', Validators.required],
      category: ['tecnologia', Validators.required],
      capacity: [100, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(0)]],
      organizer: ['', Validators.required],
      status: ['upcoming', Validators.required],
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'novo') {
      this.isEdit = true;
      this.eventId = Number(id);
      this.eventService.getEventById(this.eventId).subscribe({
        next: (event) => this.form.patchValue(event),
        error: () => this.router.navigate(['/eventos']),
      });
    }
  }

  get f() {
    return this.form.controls;
  }

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) return;

    const value = this.form.value;
    if (this.isEdit && this.eventId) {
      this.eventService
        .updateEvent(this.eventId, value)
        .subscribe((event) => this.router.navigate(['/eventos', event.id]));
    } else {
      this.eventService
        .createEvent(value)
        .subscribe((event) => this.router.navigate(['/eventos', event.id]));
    }
  }
}
