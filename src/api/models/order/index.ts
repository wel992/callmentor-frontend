import { $createPost, $createGet, $createDelete } from '@/api/config';
import { CartItem } from '@/models/CartItem';
import { Meeting } from '@/models/meeting';
import { Order } from '@/models/order';

export const generateCart = $createPost<{ from: string; cart: number[] }, CartItem[]>('/order/cart');

export const createOrder = $createPost<any, { payment_session_id: string }>('/order');

export const getOrderDetails = (orderId: number) => $createGet<undefined, { order: Order; meetings: Meeting[] }>(`/order/${orderId}`);

export const getPaymentSessionSecret = (paymentSessionId: string) => $createGet<undefined, { clientSecret: string }>(`/order/paymentSessionSecret/${paymentSessionId}`);

export const getPaymentSessionStatus = (paymentSessionId: string) => $createGet<undefined, { status: string }>(`/order/paymentSessionStatus/${paymentSessionId}`);

export const uploadFilesToGoogleDriveFolder = (orderId: number, subFolderId: string) => $createPost<Array<{ id: number }>, string>(`/order/googleDriveFoldeFiles/${orderId}/${subFolderId}`);

export const listFilesInGoogleDriveFolder = (orderId: string) => $createGet<undefined, any>(`/order/googleDriveFoldeFiles/${orderId}`);

export const createGoogleDriveFolder = (orderId: number, subFolderId: string) => $createPost<{ name: string }, string>(`/order/googleDriveFolder/${orderId}/${subFolderId}`);

export const cancelOrder = (orderId: number) => $createDelete<undefined, any>(`/order/${orderId}`);

export const approveOrder = (orderId: number) => $createPost<undefined, any>(`/order/approve/${orderId}`);

export const rejectOrder = (orderId: number) => $createPost<undefined, any>(`/order/reject/${orderId}`);

export const rescheduleMeeting = $createPost<any, any>('/order/rescheduleMeeting');