export type ParticipantStatus = 'confirmed' | 'pending' | 'cancelled';

export interface Participant {
  id: number;
  eventId: number;
  name: string;
  email: string;
  phone: string;
  registeredAt: string;
  status: ParticipantStatus;
}
