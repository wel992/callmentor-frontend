import { $createGet } from '@/api/config';
import { Meeting } from '@/models/meeting';

export const getMeetingPage = $createGet<any, any>('/meeting');

export const getMeeting = (id: string) => $createGet<undefined, Meeting>(`/meeting/${id}`);
