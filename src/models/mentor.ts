import { User } from '@/models/user';

export interface Mentor {
  id: number;
  userId: number;
  user?: User;
}