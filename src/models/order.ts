import { Mentee } from '@/models/mentee';
import { Mentor } from '@/models/mentor';
import { Service } from '@/models/service';
import { OrderStatus } from '@/models/orderStatus';
import { Meeting } from '@/models/meeting';
import { Report } from '@/models/report';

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
  orderStatus: OrderStatus;
  meeting: Meeting[];
  createdAt: Date;
  totalPrice: number;
  review?: string;
  mentorReviewResponse?: string;
  reviewAt?: Date;
  responseAt?: Date;
  report?: Report;
}