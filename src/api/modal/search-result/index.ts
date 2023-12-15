import { MentorBriefInfo } from '@/api/modal/home';
import wretchInstance from '@/api/wretch-config';
import qs from 'query-string';

export const fetchBriefMentorInfoWithSearchStrAndDates =
(
    queryObj: {
        searchStr: string;
        dateRangeFrom: number;
        dateRangeTo: number;
    },
) => wretchInstance
    .query(qs.stringify(queryObj))
    .url('/mentors/search')
    .get()
    .json<{data: {data: MentorBriefInfo[]}}>();


interface fetchedFilterFields {
    id: number;
    prompt?: string;
}
export interface fetchedFilters {
    serviceTypes: fetchedFilterFields[];
    priceRange: [number, number];
    locations: fetchedFilterFields[];
    industries: fetchedFilterFields[];
}
export const fetchFilterWithMentorIds =
(
    queryObj: {
        id: number[];
    },
) => wretchInstance
    .query(qs.stringify(queryObj))
    .url('/mentors/filters')
    .get()
    .json<{data: fetchedFilters}>();


export const fetchBriefMentorsInfoByFilters =
(
    mentorIds: number[],
    filterIds: {
        serviceTypes: number[];
        priceRange: [number, number];
        locations: number[];
        industries: number[];
    },
) => {
    const {
        serviceTypes = [],
        priceRange = [ 0, 0 ],
        locations = [],
        industries = [],
    } = filterIds;

    return wretchInstance
        .url('/mentors/filtered')
        .post({
            ids: mentorIds,
            serviceTypes,
            priceRange,
            locations,
            industries,
        })
        .json<{data: {data: MentorBriefInfo[]}}>();
};
