import {
    $createGet,
    $createPost,
} from '@/api/config';
import { Mentor } from '@/models/mentor';
import { MentorStatus } from '@/models/mentorStatus';

export const getMentor = (id: number) => $createGet<undefined, Mentor>(`/mentors/${id}`);

export const saveMentor = $createPost<Mentor & {firstName: string; lastName: string; avatarId?: number}, Mentor>('/mentors');