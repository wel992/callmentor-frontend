import { MeetingStatus } from '@/models/meetingStatus';
import { Order } from '@/models/order';

export interface Meeting {
  id: number;
  meetingStatus?: MeetingStatus;
  meetingStatusId: number;
  start: Date;
  end: Date;
  order?: Order;
  orderId: number;
  meetingUrl: string;
  rescheduledStart: Date;
  rescheduledEnd: Date;
}