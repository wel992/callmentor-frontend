import { $createPost } from '@/api/config';
import { CartItem, BasicCartItem } from '@/models/CartItem';
import { Meeting } from '@/models/meeting';

export const generateCart = $createPost<BasicCartItem[], CartItem[]>('/order/cart');

export const createOrder = $createPost<BasicCartItem[], Meeting[]>('/order');