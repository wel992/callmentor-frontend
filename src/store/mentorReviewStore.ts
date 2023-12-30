/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Mentor } from '@/models/mentor';
import { MentorStatus } from '@/models/mentorStatus';


export interface MentorReviewStore {
    mentor?: Mentor;
    saving: boolean;
    mentorStatuses: MentorStatus[];
    currentStep: number;
}

const useMentorReviewStore = create<MentorReviewStore>()(
    immer(
        devtools(set => ({
            mentor: undefined,
            saving: false,
            mentorStatuses: [],
            currentStep: 0,
        })),
    ),
);

export default useMentorReviewStore;
