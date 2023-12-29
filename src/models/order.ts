import { User } from '@/models/user';

export interface Order {
  id: number;
  userId: number;
  user?: User;
}