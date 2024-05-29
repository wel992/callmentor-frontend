import { $createGet } from '@/api/config';

export const mentorSearch = $createGet<any, any>('/search');