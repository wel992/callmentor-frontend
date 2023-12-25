import { File } from '@/models/file';

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  mentorId?: number;
  avatar?: File;
}