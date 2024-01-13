import {
    $createGet,
    $createPost,
} from '@/api/config';
import { Mentor } from '@/models/mentor';
import { MentorStatus } from '@/models/mentorStatus';

export const getMentor = (id: number) => $createGet<undefined, Mentor>(`/mentors/${id}`);

export const getMentorSelf = $createGet<undefined, Mentor>('/mentors/self');

export const getMentorStatuses = $createGet<undefined, MentorStatus[]>('/mentors/statuses');

export const saveMentor = $createPost<Mentor & {firstName: string; lastName: string; avatarId?: number}, Mentor>('/mentors');