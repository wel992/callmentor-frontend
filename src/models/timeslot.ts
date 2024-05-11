import { Mentor } from '@/models/mentor';
import { Service } from '@/models/service';

export interface Timeslot {
  id: number;
  mentorId: number;
  mentor?: Mentor;
  start: Date;
  servicesAccepted: Service[];
  isAvailable: boolean;
}

export interface CombinedTimeslot {
  // children: Timeslot[];
  start: Date;
  end: Date;
  servicesAccepted?: Service[];
}

export const TimeslotStep = 30;