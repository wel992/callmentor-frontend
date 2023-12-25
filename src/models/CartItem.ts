import { Mentor } from '@/models/mentor';
import { Service } from '@/models/service';
import { Timeslot } from '@/models/timeslot';

export interface CartItem {
  mentor: Mentor;
  items: { service: Service; timeslot: Timeslot }[];
}