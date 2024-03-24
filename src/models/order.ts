import { Mentee } from '@/models/mentee';
import { Mentor } from '@/models/mentor';
import { Service } from '@/models/service';
import { User } from '@/models/user';

export interface Order {
  id: number;
  mentor?: Mentor;
  mentorId: number;
  mentee?: Mentee;
  menteeId: number;
  service?: Service;
  serviceId: number;
  googleDriveFolderId?: string;
  preMeetingComment?: string;
}