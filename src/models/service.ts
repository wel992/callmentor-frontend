import { Mentor } from '@/models/mentor';
import { ServiceType } from '@/models/serviceType';

export interface Service {
  id: number;
  mentorId: number;
  mentor?: Mentor;
  serviceTypeId: number;
  serviceType?: ServiceType;
  price: number;
  duration: number;
}