import { $createGet } from '@/api/config';
import wretchInstance from '@/api/wretch-config';
import { ReturnDataFormat } from '@/api/wretch-config/types';
import { Meeting } from '@/models/meeting';
import qs from 'query-string';

export enum MeetingStatus {
    Cancelled = 'Cancelled',
    Completed = 'Completed',
    Upcoming = 'Upcoming',
}

export interface MeetingDataOfMentor {
    avatarAlt: string;
    avatarSrc?: string;
    company?: string;
    entryDate?: number;
    firstName?: string;
    industry?: string;
    jobTitle?: string;
    lastName?: string;
    linkedinUrl?: string;
    location?: string;
    meetingEndDate: number;
    meetingID: number;
    meetingStartDate: number;
    meetingStatus: MeetingStatus;
    meetingUrl: string;
    mentorID?: number;
    orderID: number;
    prepareMeetingComment: string;
    serviceDuration: number;
    serviceID: number;
    serviceIntroduction: string;
    serviceType: string;
}

export const fetchMeetingByMentorID =
(
    id: number[],
) => wretchInstance
    .query(qs.stringify({ id }))
    .url('/meeting/mentor')
    .get()
    .json<ReturnDataFormat<MeetingDataOfMentor[]>>(ret => ret.data);


export interface MeetingDataOfMentee {
    avatarAlt: string;
    avatarSrc: string;
    degree: string;
    firstName: string;
    industry: string;
    lastName: string;
    linkedinUrl: string;
    meetingEndDate: number;
    meetingID: number;
    meetingStartDate: number;
    meetingStatus: MeetingStatus;
    meetingUrl: string;
    menteeID: number;
    orderID: number;
    prepareMeetingComment: string;
    school: string;
    serviceDuration: number;
    serviceID: number;
    serviceIntroduction: string;
    serviceType: string;
}

export const fetchMeetingByMenteeID =
(
    id: number[],
) => wretchInstance
    .query(qs.stringify({ id }))
    .url('/meeting/mentee')
    .get()
    .json<ReturnDataFormat<MeetingDataOfMentee[]>>(ret => ret.data);




export const getMeetingPage = $createGet<any, any>('/meeting');

export const getMeeting = (id: string) => $createGet<undefined, Meeting>(`/meeting/${id}`);
