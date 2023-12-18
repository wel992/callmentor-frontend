import { Mentor } from '@/models/mentor';

export interface Timeslot {
  id: number;
  mentorId: number;
  mentor?: Mentor;
}