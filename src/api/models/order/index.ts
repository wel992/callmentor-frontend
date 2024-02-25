import { $createPost, $createGet } from '@/api/config';
import { CartItem, BasicCartItem } from '@/models/CartItem';
import { Meeting } from '@/models/meeting';
import { Order } from '@/models/order';

export const generateCart = $createPost<BasicCartItem[], CartItem[]>('/order/cart');

export const createOrder = $createPost<BasicCartItem[], Meeting[]>('/order');

export const getOrderDetails = (orderId: number) => $createGet<undefined, { order: Order; meetings: Meeting[] }>(`/order/${orderId}`);

export const getPaymentSession = (orderId: number) => $createGet<undefined, { clientSecret: string }>(`/order/payment/${orderId}`);