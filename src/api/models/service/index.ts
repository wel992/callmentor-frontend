import { $createGet, $createPost } from '@/api/config';
import { Service } from '@/models/service';
import { CombinedTimeslot } from '@/models/timeslot';

export const getServices = $createGet<undefined, Service[]>('/service');

export const addTimeRange = $createPost<any, any>('/service/addTimeRange');

export const updateTimeRange = $createPost<CombinedTimeslot, any>('/service/updateTimeRange');

export const removeTimeRange = $createPost<CombinedTimeslot, any>('/service/removeTimeRange');

export const checkIfHasResumeRewrite = $createPost<{ services: number[] }, { ifHasResumeRewrite: boolean }>('/service/checkIfHasResumeRewrite');

export const getAvailableServices = mentorId => $createGet<undefined, any>(`/service/availableServices/${mentorId}`);

export const batchDeleteTimeRange = $createPost<{ start: Date; end?: Date }, any>('/service/batchDeleteTimeRange');

export const updateTimeRangeWithAvailability = $createPost<any, any>('/service/updateTimeRangeWithAvailability');