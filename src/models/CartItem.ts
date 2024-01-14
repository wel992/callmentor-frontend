import { Mentor } from '@/models/mentor';
import { Service } from '@/models/service';
import { Timeslot } from '@/models/timeslot';

export interface CartItem {
  mentor: Mentor;
  items: {
    service: Service;
    timeslot: Timeslot;
    checked: boolean;
    start: Date;
    end: Date;
  }[];
}

export interface BasicCartItem {
  mentorId: number;
  items: {
    serviceId: number;
    timeslotId: number;
    checked: boolean;
    start: string;
  }[];
}