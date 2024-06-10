import { File } from '@/models/file';

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  mentorId?: number;
  menteeId?: number;
  mentorActive?: boolean;
  unReadMessages?: number;
  avatar?: File;
  avatarId?: number;
}