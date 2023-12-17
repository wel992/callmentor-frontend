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
import { MentorBriefInfo } from '@/api/modal/home';
import { setIfSearchBarAndDatePickerShow } from '@/store/layout-store';

interface Loadings {
    postDataLoading?: boolean;
}

interface Filter {
    id: number;
    name: string;
}

interface Filters {
    serviceTypes: Filter[];
    price: [number, number][];
    locations: Filter[];
    industries: Filter[];
}


interface PropsStore {
    searchedMentorIds: number[];
    mentorCardsData: MentorCardProps[];
    filters: Filters;
}
export const useSearchResultPropsStore = create<PropsStore>()(
    immer(
        devtools(set => ({
            searchedMentorIds: [],
            mentorCardsData: [],
            filters: {
                serviceTypes: [],
                price: [],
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

    useSearchResultPropsStore.setState((state) => {
        state.mentorCardsData = [...mappedMentorsInfo];
    });

    // console.log(useSearchResultPropsStore.getState().mentorCardsData);
};


// ==================== State =========================

interface FilterState {
    serviceTypes?: number[];
    price?: number[];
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
                price: [],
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
    freshMentorsInfoPropByFiltersState();
};


// =========
// export const setDate = (startDate: Date, endDate: Date) => {
//     useSearchResultStateStore.setState((state) => {
//         state.startDate = startDate.getTime();
//         state.endDate = endDate.getTime();
//     });
// };

// export const setSearchInput = (str: string) => {
//     useSearchResultStateStore.setState((state) => {
//         state.searchInput = str;
//     });
// };

export const freshMentorsInfoPropByFiltersState = debounce(() => {
    const {
        price,
        serviceTypes,
        locations,
        industries,
    } = useSearchResultStateStore.getState().filterIds;

    (async () => {
        const { data } = await fetchBriefMentorsInfoByFilters(
            useSearchResultPropsStore.getState().searchedMentorIds,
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
}, 400);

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

        // Set Mentors Info props
        setMentorsInfoProps(mentorBriefInfo);

        // Get mentors ids from mentors info
        const mentorIds = mentorBriefInfo.map(({ id }) => id ?? -1).filter(id => id !== -1);

        // Set Fixed searched mentor ids which are used for filtering, and they cannot be changed
        useSearchResultPropsStore.setState((state) => {
            state.searchedMentorIds = mentorIds;
        });



        // Fetch corresponding filters
        const { data } = await fetchFilterWithMentorIds(
            { id: mentorIds },
        );
        const {
            serviceTypes = [],
            industries = [],
            locations = [],
            priceRange = [ 0, 0 ],
        } = data ?? {};

        // Set these filters props
        setFilterProps({
            serviceTypes: serviceTypes.map(({ id, prompt = '' }) => ({ id, name: prompt })),
            locations: locations.map(({ id, prompt = '' }) => ({ id, name: prompt })),
            industries: industries.map(({ id, prompt = '' }) => ({ id, name: prompt })),
            price: (() => {
                let newPrices = [] as Filters['price'];

                console.log(priceRange);

                if (priceRange.length < 2) return newPrices;

                for (let increPrice = priceRange[0]; increPrice + 50 < priceRange[1]; increPrice = increPrice + 50) {
                    newPrices.push([ increPrice, increPrice + 50 - 1 ]);
                }

                // At least 1 2-bit tuple in this array! And it should have 1 price tuple in newPrices array as well
                newPrices.length === 0 || newPrices.push([ newPrices[newPrices.length - 1][1]! + 1, priceRange[1] ]);

                return newPrices;
            })(),
        });

        setIfSearchBarAndDatePickerShow(true);

        // console.log(useSearchResultPropsStore.getState().filters.price);
    })();
};

