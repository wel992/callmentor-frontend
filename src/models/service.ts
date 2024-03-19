import { File } from '@/models/file';
import { Mentor } from '@/models/mentor';
import { ServiceType } from '@/models/serviceType';

export interface Service {
  id: number;
  mentorId: number;
  mentor?: Mentor;
  serviceTypeId: number;
  serviceType?: ServiceType;
  description: string;
  price: number;
  files: File[];
  isAvailable: boolean;
}