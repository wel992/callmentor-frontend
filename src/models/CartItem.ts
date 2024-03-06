import { Mentor } from '@/models/mentor';
import { Service } from '@/models/service';

export interface CartItem {
  mentor: Mentor;
  services: Service[];
}