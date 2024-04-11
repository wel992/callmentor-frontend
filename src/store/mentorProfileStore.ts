/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Mentor } from '@/models/mentor';


export interface MentorProfileStore {
    mentor?: Mentor;
    mentorBackgrounds: any[];
    mentorExperiences: any[];
    mentorInfoModalVisible: boolean;
    saving: boolean;
    initEntity: any;
    getServicePage: (page: number) => Promise<any>;
    getReviewPage: (page: number) => Promise<any>;
}

const useMentorProfileStore = create<MentorProfileStore>()(
    immer(
        devtools(set => ({
            mentor: undefined,
            mentorBackgrounds: [],
            mentorExperiences: [],
            mentorInfoModalVisible: false,
            saving: false,
            initEntity: {},
            getServicePage: (page = 1) =>
                new Promise((resolve, reject) => {
                    resolve([]);
                }),
            getReviewPage: (page = 1) =>
                new Promise((resolve, reject) => {
                    resolve([]);
                }),
        })),
    ),
);

export default useMentorProfileStore;
