import {
    $createGet,
    $createPost,
} from '@/api/config';
import { Mentor } from '@/models/mentor';

export const getMentor = (id: number) => $createGet<undefined, Mentor>(`/mentors/${id}`);

export const saveMentor = $createPost<Mentor, Mentor>('/mentors');