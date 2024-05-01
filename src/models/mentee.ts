import { Degree } from '@/models/degree';
import { Field } from '@/models/field';
import { File } from '@/models/file';
import { School } from '@/models/school';
import { User } from '@/models/user';
import { PropsWithChildren } from 'react';

export interface Mentee {
  id: number;
  userId: number;
  user?: User;
  degreeId: number;
  degree?: Degree;
  schoolId: number;
  school?: School;
  fieldId: number;
  field?: Field;
  graduateAt: Date;
  linkedinUrl?: string;
  resumes: File[];
}

export interface MenteeCardData extends PropsWithChildren {
  id?: number;
  coverSrc?: string;
  coverAlt?: string;
  name?: string;
  school?: string;
  degree?: string;
  isHorizontal?: boolean;
  hasLink?: boolean;
}