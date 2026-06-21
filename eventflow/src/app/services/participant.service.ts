import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Participant } from '../models/participant.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ParticipantService {
  private apiUrl = `${environment.apiUrl}/participants`;

  constructor(private http: HttpClient) {}

  getByEvent(eventId: number): Observable<Participant[]> {
    return this.http.get<Participant[]>(`${this.apiUrl}/event/${eventId}`);
  }

  register(
    data: Omit<Participant, 'id' | 'registeredAt' | 'status'>,
  ): Observable<Participant> {
    return this.http.post<Participant>(this.apiUrl, data);
  }

  updateStatus(
    id: number,
    status: Participant['status'],
  ): Observable<Participant> {
    return this.http.put<Participant>(`${this.apiUrl}/${id}/status`, { status });
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
