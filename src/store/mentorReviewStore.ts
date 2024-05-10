/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { MentorReview } from '@/models/mentorReview';
import { MentorStatus } from '@/models/mentorStatus';


export interface MentorReviewStore {
    mentorReview?: MentorReview;
    saving: boolean;
    mentorStatuses: MentorStatus[];
    currentStep: number;
    loading: boolean;
}

const useMentorReviewStore = create<MentorReviewStore>()(
    immer(
        devtools(set => ({
            mentorReview: undefined,
            saving: false,
            mentorStatuses: [],
            currentStep: 0,
            loading: false,
        })),
    ),
);

export default useMentorReviewStore;
