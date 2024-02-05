import { Mentor } from '@/models/mentor';
import { File } from '@/models/file';

export interface MentorReview {
  id: number;
  mentorId: number;
  mentor?: Mentor;
  jobOfferId?: number;
  jobOffer?: File;
  workPermitId?: number;
  workPermit?: File;
  workPermitTypeId?: number;
  agreePolicy: boolean;
}