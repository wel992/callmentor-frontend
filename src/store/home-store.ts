/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { fetchAllMentorBriefInfo } from '../api/modal/home/index';
import { MentorCardData } from '../views/common/mentor-card/MentorCard';
import { setIfSearchBarAndDatePickerShow } from '@/store/layout-store';

export interface Loadings {
    postDataLoading?: boolean;
}

export interface Store {
    mentorCardsData: MentorCardData[];
    searchInput: string;
    searchAutoCompleteData: string[];
    startDate: number;
    endDate: number;

    // About Component Render State
    loadings?: Loadings;
}

const useHomeStore = create<Store>()(
    immer(
        devtools(set => ({
            mentorCardsData: [],
            searchInput: '',
            searchAutoCompleteData: [],
            startDate: Date.now(),
            endDate: Date.now(),
            loadings: {
                postDataLoading: undefined,
            },
        })),
    ),
);

export const setDate = (startDate: Date, endDate: Date) => {
    useHomeStore.setState((state) => {
        state.startDate = startDate.getTime();
        state.endDate = endDate.getTime();
    });
};

export const setSearchInput = (str: string) => {
    useHomeStore.setState((state) => {
        state.searchInput = str;
    });
};


export const initialization = () => {
    fetchAllMentorBriefInfo()
        .then((res) => {
            const items = res.data.data;
            useHomeStore.setState((state) => {
                state.mentorCardsData = items.map<MentorCardData>((mentorPost) => {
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
            });
            // console.log(res);
        });
    setIfSearchBarAndDatePickerShow(false);
};



export default useHomeStore;

export const setLoadings = (loadings: Loadings) => {
    useHomeStore.setState((state) => {
        state.loadings = { ...state.loadings, ...loadings };
    });
};

export const setStoreData = (posts: MentorCardData[]) => {
    useHomeStore.setState((state) => {
        state.mentorCardsData = posts;
    });
};