import { $createGet, $createPost } from '@/api/config';

export const zoomInit = $createPost<{ meetingNumber: string; role: number }, { signature: string; zak: string }>('/meeting/zoomInit');
