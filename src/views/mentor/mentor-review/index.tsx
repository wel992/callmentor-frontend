import useMentorReviewStore from '@/store/mentorReviewStore';
import useCurrentUserStore from '@/store/currentUserStore';
import { useEffect } from 'react';
import { Steps, Space } from '@douyinfe/semi-ui';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import MentorReviewReviewing from '@/views/mentor/mentor-review/mentor-review-reviewing';
import MentorReviewTraining from '@/views/mentor/mentor-review/mentor-review-training';
import MentorReviewDone from '@/views/mentor/mentor-review/mentor-review-done';
import { getEntitySelf, getEntityPage } from '@/api/models/generalEntity';

const MentorReview = () => {
    const { mentorReview, mentorStatuses, currentStep } = useMentorReviewStore();
    const currentUser = useCurrentUserStore(state => state.currentUser);

    useEffect(() => {
        getEntityPage('MentorStatus')({
            page: 1,
            limit: 1000,
        }).send().then((statusesResult) => {
            getEntitySelf('MentorReview', -1)().send().then((mentorReview) => {
                useMentorReviewStore.setState((state) => {
                    state.mentorStatuses = statusesResult.data;
                    state.mentorReview = mentorReview;
                    state.currentStep = statusesResult.data.findIndex(s => s.id === mentorReview.mentor.mentorStatusId);
                });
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
                    <Steps.Step title={ms.name} key={ms.id} />
                ))}
            </Steps>
            {mentorStatuses[currentStep]?.name === 'Uploading' ? (
                <MentorReviewUploading />
            ) : undefined}
            {mentorStatuses[currentStep]?.name === 'Reviewing' ? (
                <MentorReviewReviewing />
            ) : undefined}
            {mentorStatuses[currentStep]?.name === 'Training' ? (
                <MentorReviewTraining />
            ) : undefined}
            {mentorStatuses[currentStep]?.name === 'Done' ? (
                <MentorReviewDone />
            ) : undefined}
        </Space>
    );
};

export default MentorReview;