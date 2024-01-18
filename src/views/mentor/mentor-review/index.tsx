import { getMentorSelf, getMentorStatuses } from '@/api/models/mentor';
import useMentorReviewStore from '@/store/mentorReviewStore';
import useCurrentUserStore from '@/store/currentUserStore';
import { useEffect } from 'react';
import { Steps, Space } from '@douyinfe/semi-ui';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import MentorReviewReviewing from '@/views/mentor/mentor-review/mentor-review-reviewing';
import MentorReviewTraining from '@/views/mentor/mentor-review/mentor-review-training';

const MentorReview = () => {
    const mentor = useMentorReviewStore(state => state.mentor);
    const mentorStatuses = useMentorReviewStore(state => state.mentorStatuses);
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const currentStep = useMentorReviewStore(state => state.currentStep);

    useEffect(() => {
        getMentorStatuses().send().then((statuses) => {
            getMentorSelf().send().then((mentor) => {
                useMentorReviewStore.setState((state) => {
                    state.mentorStatuses = statuses;
                    state.mentor = mentor;
                    state.currentStep = statuses.findIndex(s => s.id === mentor.mentorStatusId);
                });
                console.log(mentor.mentorStatus?.name);
            });
        });
    }, [currentUser]);

    return (
        <Space vertical align='start' className='w-100'>
            <Steps
                className='w-100'
                current={currentStep}
                onChange={i => console.log(i)}
            >
                {mentorStatuses.map(ms => (
                    <Steps.Step title={ms.name} />
                ))}
            </Steps>
            {mentorStatuses[currentStep]?.name === 'Uploading' ? (
                <MentorReviewUploading useMentorReviewStore={useMentorReviewStore} />
            ) : undefined}
            {mentorStatuses[currentStep]?.name === 'Reviewing' ? (
                <MentorReviewReviewing />
            ) : undefined}
            {mentorStatuses[currentStep]?.name === 'Training' ? (
                <MentorReviewTraining />
            ) : undefined}
        </Space>
    );
};

export default MentorReview;