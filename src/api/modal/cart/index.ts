import { $createPost } from '@/api/config';
import { CartItem, BasicCartItem } from '@/models/CartItem';

export const generateCart = $createPost<BasicCartItem[], CartItem[]>('/order/cart');