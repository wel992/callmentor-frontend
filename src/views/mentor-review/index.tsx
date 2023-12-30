import { getMentor, getMentorStatuses } from '@/api/modal/mentorProfile';
import useMentorReviewStore from '@/store/mentorReviewStore';
import useCurrentUserStore from '@/store/currentUserStore';
import { useEffect } from 'react';
import { Steps } from '@douyinfe/semi-ui';

const MentorReview = () => {
    const mentor = useMentorReviewStore(state => state.mentor);
    const mentorStatuses = useMentorReviewStore(state => state.mentorStatuses);
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const currentStep = useMentorReviewStore(state => state.currentStep);

    useEffect(() => {
        const mentorId = currentUser?.mentorId;
        if (mentorId) {
            getMentorStatuses().send().then((statuses) => {
                getMentor(mentorId)().send().then((mentor) => {
                    useMentorReviewStore.setState((state) => {
                        state.mentorStatuses = statuses;
                        state.mentor = mentor;
                        state.currentStep = statuses.findIndex(s => s.id === mentor.mentorStatusId);
                    });
                    console.log(mentor.mentorStatus?.name);
                });
            });
        }
    }, [currentUser]);

    return (
        <div>
            <Steps current={currentStep} onChange={i => console.log(i)}>
                {mentorStatuses.map(ms => (
                    <Steps.Step title={ms.name} />
                ))}
            </Steps>
        </div>
    );
};

export default MentorReview;