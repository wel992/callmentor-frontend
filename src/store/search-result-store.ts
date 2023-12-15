/* eslint-disable @typescript-eslint/no-unused-vars */
import {
    fetchBriefMentorInfoWithSearchStrAndDates,
    fetchFilterWithMentorIds,
    fetchBriefMentorsInfoByFilters,
} from '@/api/modal/search-result';
import { MentorCardData as MentorCardProps } from '@/views/common/mentor-card/MentorCard';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { debounce } from 'lodash';
import { log } from 'console';
import { MentorBriefInfo } from '@/api/modal/home';

interface Loadings {
    postDataLoading?: boolean;
}

interface Filter {
    id: number;
    name: string;
}

interface Filters {
    serviceTypes: Filter[];
    price: [number, number];
    locations: Filter[];
    industries: Filter[];
}


interface PropsStore {
    mentorCardsData: MentorCardProps[];
    filters: Filters;
}
export const useSearchResultPropsStore = create<PropsStore>()(
    immer(
        devtools(set => ({
            mentorCardsData: [],
            filters: {
                serviceTypes: [],
                price: [ 0, 0 ],
                locations: [],
                industries: [],
            },
        })),
    ),
);
export const setFilterProps = (filters: Filters) => {
    useSearchResultPropsStore.setState((state) => {
        state.filters = {
            ...filters,
        };
    });
};
export const setMentorsInfoProps = (mentorsInfo: MentorBriefInfo[]) => {
    const mappedMentorsInfo = mentorsInfo.map<MentorCardProps>((mentorPost) => {
        const {
            id,
            firstName,
            lastName,
            jobTitle,
            industry,
            company,
            location,
            // entryDate,
            // linkedinUrl,
            // avatarSrc,
        } = mentorPost;
        return {
            id,
            name: `${firstName} ${lastName}`,
            title: jobTitle,
            introduction: `${industry}\n${company}`,
            location,
            price: '97',
            tags: [ 'Internal Referral', 'Mock Interview', 'Consulting' ],
            coverSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
        };
    });

    console.log(useSearchResultPropsStore.getState().mentorCardsData);

    useSearchResultPropsStore.setState((state) => {
        state.mentorCardsData = [...mappedMentorsInfo];
    });

    console.log(useSearchResultPropsStore.getState().mentorCardsData);
};


// ==================== State =========================

interface FilterState {
    serviceTypes?: number[];
    price?: [number, number];
    locations?: number[];
    industries?: number[];
}

interface StateStore {
    searchInput: string;
    searchAutoCompleteData: string[];
    startDate: number;
    endDate: number;
    filterIds: Required<FilterState>;

    // About Component Render State
    loadings?: Loadings;
}

export const useSearchResultStateStore = create<StateStore>()(
    immer(
        devtools(set => ({
            searchInput: '',
            searchAutoCompleteData: [],
            startDate: Date.now(),
            endDate: Date.now(),
            filterIds: {
                serviceTypes: [],
                price: [ 0, 0 ],
                locations: [],
                industries: [],
            },
            loadings: {
                postDataLoading: undefined,
            },
        })),
    ),
);

export const setFilterIdsState = (filterState: FilterState) => {
    useSearchResultStateStore.setState((state) => {
        const { filterIds } = state;
        const {
            serviceTypes = filterIds.serviceTypes,
            price = filterIds.price,
            locations = filterIds.locations,
            industries = filterIds.industries,
        } = filterState;

        state.filterIds = {
            serviceTypes,
            price,
            locations,
            industries,
        };
    });
    console.log(useSearchResultStateStore.getState().filterIds);

    debounce(() => {
        setMentorsInfoPropByFiltersState();
    }, 1000)();
};


// =========
export const setDate = (startDate: Date, endDate: Date) => {
    useSearchResultStateStore.setState((state) => {
        state.startDate = startDate.getTime();
        state.endDate = endDate.getTime();
    });
};

export const setSearchInput = (str: string) => {
    useSearchResultStateStore.setState((state) => {
        state.searchInput = str;
    });
};

export const setMentorsInfoPropByFiltersState = () => {
    const {
        price,
        serviceTypes,
        locations,
        industries,
    } = useSearchResultStateStore.getState().filterIds;

    (async () => {
        const { data } = await fetchBriefMentorsInfoByFilters(
            useSearchResultPropsStore.getState().mentorCardsData
                .map(({ id }) => id ?? -1)
                .filter(id => id !== -1),
            {
                priceRange: price,
                serviceTypes,
                locations,
                industries,
            },
        );

        const fetchedMentorsInfo = data.data;
        setMentorsInfoProps(fetchedMentorsInfo);
    })();
};
// ==========


// ===================== initialization ====================

export const initialization = (searchStr: string, startDate: number, endDate: number) => {
    (async () => {
        const res = await fetchBriefMentorInfoWithSearchStrAndDates(
            {
                searchStr,
                dateRangeFrom: startDate,
                dateRangeTo: endDate,
            },
        );
        const mentorBriefInfo = res.data.data;

        setMentorsInfoProps(mentorBriefInfo);
        // console.log(useSearchResultPropsStore.getState().mentorCardsData);

        const { data } = await fetchFilterWithMentorIds(
            { id: mentorBriefInfo.map(({ id }) => id ?? -1).filter(id => id !== -1) },
        );
        const {
            serviceTypes = [],
            industries = [],
            locations = [],
            priceRange = [ 0, 0 ],
        } = data ?? {};

        setFilterProps({
            serviceTypes: serviceTypes.map(({ id, prompt = '' }) => ({ id, name: prompt })),
            locations: locations.map(({ id, prompt = '' }) => ({ id, name: prompt })),
            industries: industries.map(({ id, prompt = '' }) => ({ id, name: prompt })),
            price: priceRange,
        });

        setFilterIdsState({
            price: priceRange,
        });
    })();
};

