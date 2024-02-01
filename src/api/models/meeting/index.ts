import { $createGet, $createPost } from '@/api/config';

export const listFilesInGoogleDriveFolder = (folderId: string) => $createGet<undefined, any>(`/meeting/googleDriveFolder/${folderId}`);

export const zoomInit = $createPost<{ meetingNumber: string; role: number }, { signature: string; zak: string }>('/meeting/zoomInit');
