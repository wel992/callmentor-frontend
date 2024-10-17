/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { MentorReview } from '@/models/mentorReview';
import { MentorStatus } from '@/models/mentorStatus';
import { Toast } from '@douyinfe/semi-ui';
import { updateMentorStatus as updateMentorStatusApi } from '@/api/models/mentor';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';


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

export const updateMentorStatus = (mentorId, statusName, mentorStatuses) => {
    // const { mentorStatuses } = useMentorReviewStore();
    const statusIndex = mentorStatuses.findIndex(s => s.name === statusName);
    if (!mentorId || statusIndex < 0) {
        return;
    }
    useMentorReviewStore.setState((state) => {
        state.statusChanging = true;
    });
    updateMentorStatusApi(mentorId, statusName)().send().then(() => {
        Toast.success(`Moved to ${statusName}!`);
        useMentorReviewStore.setState((state) => {
            state.currentStep = mentorStatuses.findIndex(s => s.name === statusName);
        });
        useRegistrationPanelStore.setState((state) => {
            state.currentStep = mentorStatuses.findIndex(s => s.name === statusName);
        });
    }).finally(() => {
        useMentorReviewStore.setState((state) => {
            state.statusChanging = false;
        });
    });
};
