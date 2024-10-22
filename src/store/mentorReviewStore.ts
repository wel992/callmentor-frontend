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
    mentorStatuses: MentorStatus[];
}

const useMentorReviewStore = create<MentorReviewStore>()(
    immer(
        devtools(set => ({
            mentorReview: undefined,
            mentorStatuses: [],
        })),
    ),
);

export default useMentorReviewStore;

export const updateMentorStatus = (mentorId, statusName) => {
    const { mentorStatuses } = useMentorReviewStore.getState();
    const statusIndex = mentorStatuses.findIndex(s => s.name === statusName);
    if (!mentorId || statusIndex < 0) {
        return;
    }
    useRegistrationPanelStore.setState((state) => {
        state.statusChanging = true;
    });
    updateMentorStatusApi(mentorId, statusName)().send().then(() => {
        Toast.success(`Moved to ${statusName}!`);
        useRegistrationPanelStore.setState((state) => {
            state.currentStep = mentorStatuses.findIndex(s => s.name === statusName);
        });
    }).finally(() => {
        useRegistrationPanelStore.setState((state) => {
            state.statusChanging = false;
        });
    });
};

export const skipToDone = () => {
    const { mentorStatuses } = useMentorReviewStore.getState();
    useRegistrationPanelStore.setState((state) => {
        const newSteps = [...state.steps];
        newSteps[state.currentStep].status = 'wait';
        state.steps = newSteps;
        state.currentStep = mentorStatuses.findIndex(s => s.name === 'Done');
    });
};
