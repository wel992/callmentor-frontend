import { User } from '@/models/user';
import { JobTitle } from '@/models/jobTitle';
import { Location } from '@/models/location';
import { Field } from '@/models/field';
import { Company } from '@/models/company';
import { Service } from '@/models/service';
import { PropsWithChildren } from 'react';
import { MentorStatus } from '@/models/mentorStatus';

export interface Mentor {
  id: number;
  userId: number;
  user?: User;
  mentorStatus?: MentorStatus;
  mentorStatusId: number;
  jobTitle?: JobTitle;
  jobTitleId?: number;
  hourlySalary: number;
  location?: Location;
  locationId?: number;
  field?: Field;
  fieldId?: number;
  company?: string;
  entryDate: Date;
  service?: Service[];
  description: string;
  linkedinUrl: string;
}

export interface MentorCardData extends PropsWithChildren {
  id?: number;
  coverSrc?: string;
  coverAlt?: string;
  name?: string;
  location?: string;
  jobTitle?: string;
  tags?: string[];
  isHorizontal?: boolean;
  description?: string;
}