import wretchInstance from '@/api/wretch-config';
import qs from 'query-string';
import { MentorBriefInfo } from '@/models/mentor';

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
