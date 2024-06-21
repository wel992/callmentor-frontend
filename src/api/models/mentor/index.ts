import { $createGet } from '@/api/config';

export const mentorSearch = $createGet<any, any>('/search');


export const updateMentorStatus = (mentorId: number, mentorStatus: string) => $createGet<any, any>(`/mentor/updateMentorStatus/${mentorId}/${mentorStatus}`);