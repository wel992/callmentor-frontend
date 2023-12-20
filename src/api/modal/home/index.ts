import wretchInstance from '@/api/wretch-config';
import qs from 'query-string';

export interface MentorBriefInfo {
    id?: number;
    firstName?: string;
    lastName?: string;
    jobTitle?: string;
    industry?: string;
    company?: string;
    location?: string;
    entryDate?: number;
    linkedinUrl?: string;
    avatarSrc?: string;
    services?: string[];
}

export const fetchAllMentorBriefInfo =
    () => wretchInstance
        .url('/mentors/brief-info')
        .get()
        .json<{data: {data: MentorBriefInfo[]}}>();

export const fetchMentorBriefInfoByIds =
    (
        queryObj: {
            id: number[];
            page: number;
            size: number;
        },
    ) => wretchInstance
        .query(qs.stringify(queryObj))
        .url('/mentors/brief-info')
        .get()
        .json<{data: {data: MentorBriefInfo[]}}>();
