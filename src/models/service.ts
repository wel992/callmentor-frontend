import { Mentor } from '@/models/mentor';

export interface Service {
  id: number;
  mentorId: number;
  mentor?: Mentor;
}