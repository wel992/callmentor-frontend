import {
    $createGet,
    $createPost,
} from '@/api/config';
import { Mentor } from '@/models/mentor';
import { MentorStatus } from '@/models/mentorStatus';
import { Service } from '@/models/service';
import { Timeslot } from '@/models/timeslot';

export const getMentor = (id: number) => $createGet<undefined, Mentor>(`/mentors/${id}`);

export const getMentorSelf = $createGet<undefined, Mentor>('/mentors/self');

export const getMentorStatuses = $createGet<undefined, MentorStatus[]>('/mentors/statuses');

export const saveMentor = $createPost<Mentor & {firstName: string; lastName: string; avatarId?: number}, Mentor>('/mentors');

export const getServices = (id: number) => $createGet<undefined, Service[]>(`/mentors/services/${id}`);

export const saveService = $createPost<Service, Service>('/mentors/service');

export const getTimeslots = (id: number) => $createGet<undefined, Timeslot[]>(`/mentors/timeslots/${id}`);

export const saveTimeslot = $createPost<Timeslot, Timeslot>('/mentors/timeslot');