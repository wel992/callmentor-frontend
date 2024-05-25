import { User } from '@/models/user';
import { JobTitle } from '@/models/jobTitle';
import { Location } from '@/models/location';
import { Field } from '@/models/field';
import { Service } from '@/models/service';
import { PropsWithChildren } from 'react';
import { MentorStatus } from '@/models/mentorStatus';
import { Expertise } from '@/models/expertise';
import { Language } from '@/models/language';

export interface Mentor {
  id: number;
  userId: number;
  user?: User;
  mentorStatus?: MentorStatus;
  mentorStatusId: number;
  jobTitle?: string;
  jobTypeId: number;
  hourlySalary: number;
  location?: Location;
  locationId?: number;
  field?: Field[];
  expertise?: Expertise[];
  company?: string;
  entryDate: Date;
  service?: Service[];
  description: string;
  language?: Language[];
  linkedinUrl: string;
  ifProvideReferral: boolean;
}

export interface MentorCardData extends PropsWithChildren {
  id?: number;
  coverSrc?: string;
  coverAlt?: string;
  name?: string;
  location?: string;
  jobTitle?: string;
  company?: string;
  services?: string[];
  expertises?: string[];
  isHorizontal?: boolean;
  hasLink?: boolean;
  ifProvideReferral?: boolean;
}