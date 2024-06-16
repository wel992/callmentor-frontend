/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { MentorReview } from '@/models/mentorReview';
import { MentorStatus } from '@/models/mentorStatus';
import { updateEntitySelf } from '@/api/models/generalEntity';
import { Toast } from '@douyinfe/semi-ui';


export interface MentorReviewStore {
    mentorReview?: MentorReview;
    statusChanging: boolean;
    mentorStatuses: MentorStatus[];
    currentStep: number;
    loading: boolean;
}

const useMentorReviewStore = create<MentorReviewStore>()(
    immer(
        devtools(set => ({
            mentorReview: undefined,
            statusChanging: false,
            mentorStatuses: [],
            currentStep: 0,
            loading: false,
        })),
    ),
);

export default useMentorReviewStore;

export const updateMentorStatus = (mentorReview, mentorStatuses, newStatusName) => {
    const statusIndex = mentorStatuses.findIndex(s => s.name === newStatusName);
    if (mentorReview && statusIndex >= 0) {
        const status = mentorStatuses.find(s => s.name === newStatusName);
        const values = {
            id: mentorReview.mentorId,
            mentorStatusId: status?.id,
        };
        useMentorReviewStore.setState((state) => {
            state.statusChanging = true;
        });
        updateEntitySelf('Mentor')(values).send().then(() => {
            Toast.success(`Moved to ${newStatusName}!`);
            useMentorReviewStore.setState((state) => {
                state.currentStep = statusIndex;
            });
        }).finally(() => {
            useMentorReviewStore.setState((state) => {
                state.statusChanging = false;
            });
        });
    }
}
