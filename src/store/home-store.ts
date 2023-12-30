/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { fetchAllMentorBriefInfo } from '../api/models/home/index';
import { MentorCardData } from '@/models/mentor';
import { setIfSearchBarAndDatePickerShow } from '@/store/layout-store';
import { mentorBriefInfoToMentorCardData } from '@/store/components/mentorCardStore';

export interface Loadings {
    postDataLoading?: boolean;
}

export interface Store {
    mentorCardsData: MentorCardData[];

    // About Component Render State
    loadings?: Loadings;
}

export const useHomeStore = create<Store>()(
    immer(
        devtools(set => ({
            mentorCardsData: [],
            loadings: {
                postDataLoading: undefined,
            },
        })),
    ),
);


export const initialization = () => {
    fetchAllMentorBriefInfo()
        .then((res) => {
            const items = res.data.data;
            useHomeStore.setState((state) => {
                state.mentorCardsData = items.map<MentorCardData>(mentor =>
                    mentorBriefInfoToMentorCardData(mentor, false));
            });
            // console.log(res);
        });
    setIfSearchBarAndDatePickerShow(false);
};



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