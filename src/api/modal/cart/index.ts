import { $createPost } from '@/api/config';
import { CartItem } from '@/models/CartItem';

interface ReqCartItem {
  serviceId: number;
  timeslotId: number;
}

export const generateCart = $createPost<ReqCartItem[], CartItem[]>('/order/cart');