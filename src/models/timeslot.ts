import { Mentor } from '@/models/mentor';
import { Service } from '@/models/service';

export interface Timeslot {
  id: number;
  mentorId: number;
  mentor?: Mentor;
  start: Date;
  end: Date;
  servicesAccepted?: Service[];
}