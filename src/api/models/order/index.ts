import { $createPost, $createGet } from '@/api/config';
import { CartItem, BasicCartItem } from '@/models/CartItem';
import { Meeting } from '@/models/meeting';
import { Order } from '@/models/order';

export const generateCart = $createPost<BasicCartItem[], CartItem[]>('/order/cart');

export const createOrder = $createPost<BasicCartItem[], { payment_session_id: string }>('/order');

export const getOrderDetails = (orderId: number) => $createGet<undefined, { order: Order; meetings: Meeting[] }>(`/order/${orderId}`);

export const getPaymentSessionSecret = (paymentSessionId: string) => $createGet<undefined, { clientSecret: string }>(`/order/paymentSessionSecret/${paymentSessionId}`);

export const getPaymentSessionStatus = (paymentSessionId: string) => $createGet<undefined, { status: string }>(`/order/paymentSessionStatus/${paymentSessionId}`);