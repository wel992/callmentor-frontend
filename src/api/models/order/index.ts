import { $createPost, $createGet, $createDelete } from '@/api/config';
import { CartItem } from '@/models/CartItem';

export const generateCart = $createPost<{ from: string; cart: number[] }, CartItem[]>('/order/cart');

export const createOrder = $createPost<any, { payment_session_id: string; createdAt: Date }>('/order');

export const getPaymentSessionSecret = (paymentSessionId: string) => $createGet<undefined, { clientSecret: string }>(`/order/paymentSessionSecret/${paymentSessionId}`);

export const getPaymentSessionStatus = (paymentSessionId: string) => $createGet<undefined, { status: string }>(`/order/paymentSessionStatus/${paymentSessionId}`);

export const uploadFilesToGoogleDriveFolder = (orderId: number, subFolderId: string) => $createPost<Array<{ id: number }>, { status: string }>(`/order/googleDriveFoldeFiles/${orderId}/${subFolderId}`);

export const listFilesInGoogleDriveFolder = (orderId: string) => $createGet<undefined, any>(`/order/googleDriveFoldeFiles/${orderId}`);

export const listFilesInGoogleDriveFolderInBin = (orderId: string) => $createGet<undefined, any>(`/order/googleDriveFoldeFilesInBin/${orderId}`);

export const createGoogleDriveFolder = (orderId: number, subFolderId: string) => $createPost<{ name: string }, { status: string }>(`/order/googleDriveFolder/${orderId}/${subFolderId}`);

export const createGoogleDriveFile = (orderId: number, subFolderId: string) => $createPost<{ name: string }, { status: string }>(`/order/createGoogleDriveFile/${orderId}/${subFolderId}`);

export const downloadGoogleDriveFile = (orderId: number) => $createPost<{ fileId: string }, { downloadUrl: string }>(`/order/downloadGoogleDriveFile/${orderId}`);

export const renameGoogleDriveFile = (orderId: number) => $createPost<{ fileId: string; newName: string }, { status: string }>(`/order/renameGoogleDriveFile/${orderId}`);

export const moveGoogleDriveFileToBin = (orderId: number) => $createPost<{ fileId: string }, { status: string }>(`/order/moveGoogleDriveFileToBin/${orderId}`);

export const restoreGoogleDriveFileFromBin = (orderId: number) => $createPost<{ fileId: string }, { status: string }>(`/order/restoreGoogleDriveFileFromBin/${orderId}`);

export const deleteGoogleDriveFileFromBin = (orderId: number) => $createPost<{ fileId: string }, { status: string }>(`/order/deleteGoogleDriveFileFromBin/${orderId}`);

export const cancelOrder = (orderId: number) => $createDelete<undefined, any>(`/order/${orderId}`);

export const approveOrder = (orderId: number) => $createPost<undefined, any>(`/order/approve/${orderId}`);

export const rejectOrder = (orderId: number) => $createPost<undefined, any>(`/order/reject/${orderId}`);

export const rescheduleMeeting = $createPost<any, any>('/order/rescheduleMeeting');

export const acceptRescheduledMeeting = (meetingId: number | string) => $createGet<undefined, any>(`/order/acceptRescheduledMeeting/${meetingId}`);

export const rejectRescheduledMeeting = (meetingId: number | string) => $createGet<undefined, any>(`/order/rejectRescheduledMeeting/${meetingId}`);

export const createReport = $createPost<any, { orderId: number; comment: string; ifNeedRefund: boolean }>('/order/report');