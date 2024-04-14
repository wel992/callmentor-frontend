import { Mentor } from '@/models/mentor';
import { File } from '@/models/file';

export interface MentorReview {
  id: number;
  mentorId: number;
  mentor?: Mentor;
  jobOfferId?: number;
  jobOffer?: File;
  proofOfEmploymentTypeId?: number;
  agreePolicy: boolean;
  yearOfEmployment?: number;
}