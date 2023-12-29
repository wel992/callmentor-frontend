import { User } from '@/models/user';

export interface Mentee {
  id: number;
  userId: number;
  user?: User;
}