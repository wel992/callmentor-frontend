import { $createPost, $createGet } from '@/api/config';
import { CartItem } from '@/models/CartItem';
import { Meeting } from '@/models/meeting';
import { Order } from '@/models/order';

export const generateCart = $createPost<number[], CartItem[]>('/order/cart');

export const createOrder = $createPost<any, { payment_session_id: string }>('/order');

export const getOrderDetails = (orderId: number) => $createGet<undefined, { order: Order; meetings: Meeting[] }>(`/order/${orderId}`);

export const getPaymentSessionSecret = (paymentSessionId: string) => $createGet<undefined, { clientSecret: string }>(`/order/paymentSessionSecret/${paymentSessionId}`);

export const getPaymentSessionStatus = (paymentSessionId: string) => $createGet<undefined, { status: string }>(`/order/paymentSessionStatus/${paymentSessionId}`);

export const uploadFilesToGoogleDriveFolder = (orderId: number) => $createPost<Array<{ id: number }>, string>(`/order/googleDriveFolder/${orderId}`);

export const listFilesInGoogleDriveFolder = (orderId: string) => $createGet<undefined, any>(`/order/googleDriveFolder/${orderId}`);