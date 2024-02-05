import { MeetingStatus } from '@/models/meetingStatus';
import { Mentee } from '@/models/mentee';
import { Mentor } from '@/models/mentor';
import { Order } from '@/models/order';
import { Service } from '@/models/service';
import { Timeslot } from '@/models/timeslot';

export interface Meeting {
  id: number;
  meetingStatus?: MeetingStatus;
  meetingStatusId: number;
  mentor?: Mentor;
  mentorId: number;
  mentee?: Mentee;
  menteeId: number;
  service?: Service;
  serviceId: number;
  start: Date;
  end: Date;
  order?: Order;
  orderId: number;
  preMeetingComment?: string;
  meetingUrl: string;
  googleDriveFolderId?: string;
}