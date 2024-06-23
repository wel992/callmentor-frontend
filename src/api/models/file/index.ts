import { $createGet } from '@/api/config';

export const getPrivateFile = (fileId: number) =>
    $createGet<undefined, any>(`/file/azure/private/${fileId}`);