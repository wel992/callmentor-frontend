import useMentorReviewStore from '@/store/mentorReviewStore';
import { useEffect, useState } from 'react';
import { Steps, Space, Skeleton, Banner } from '@douyinfe/semi-ui';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import MentorReviewReviewing from '@/views/mentor/mentor-review/mentor-review-reviewing';
import MentorReviewTraining from '@/views/mentor/mentor-review/mentor-review-training';
import MentorReviewPayout from '@/views/mentor/mentor-review/mentor-review-payout';
import MentorReviewDone from '@/views/mentor/mentor-review/mentor-review-done';
import { getEntitySelf, getEntityPage } from '@/api/models/generalEntity';
import MentorReviewAvailability from '@/views/mentor/mentor-review/mentor-review-availability';
import useCurrentUserStore from '@/store/currentUserStore';

const MentorReview = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { loading, mentorStatuses, currentStep } = useMentorReviewStore();

    const [ isMobile, setIsMobile ] = useState(window.innerWidth <= 600);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 600);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);



    useEffect(() => {
        if (currentUser && currentUser.id > 0) {
            useMentorReviewStore.setState((state) => {
                state.loading = true;
            });
            getEntityPage('MentorStatus')({
                page: 1,
                limit: 1000,
            }).send().then((statusesResult) => {
                getEntitySelf('MentorReview', -1)().send().then((mentorReview) => {
                    useMentorReviewStore.setState((state) => {
                        state.mentorStatuses = statusesResult.data;
                        state.mentorReview = mentorReview;
                        state.currentStep = statusesResult.data.findIndex(s => s.id === mentorReview.mentor.mentorStatusId);
                        state.loading = false;
                    });
                });
            });
        }
    }, [currentUser]);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return currentUser && currentUser.id > 0 ? (
        <div className='main-container'>
            <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
                <Space vertical align='start' className='w-100'>
                    {![ 'Connecting Payout', 'Done' ].includes(mentorStatuses[currentStep]?.name) && <Steps
                        className='w-100'
                        current={currentStep}
                        direction={isMobile ? 'vertical' : 'horizontal'}
                    >
                        {mentorStatuses.map(ms => ![ 'Connecting Payout', 'Done' ].includes(ms.name) && (

                            <Steps.Step
                                title={ms.name}
                                key={ms.id}
                                style={{
                                    display: isMobile && mentorStatuses[currentStep]?.name !== ms.name ? 'none' : '',
                                }}
                            />
                        ))}

                    </Steps> }
                    {mentorStatuses[currentStep]?.name === 'Profiling' ? (
                        <MentorReviewUploading />
                    ) : undefined}
                    {mentorStatuses[currentStep]?.name === 'Reviewing' ? (
                        <MentorReviewReviewing />
                    ) : undefined}
                    {mentorStatuses[currentStep]?.name === 'Training' ? (
                        <MentorReviewTraining />
                    ) : undefined}
                    {mentorStatuses[currentStep]?.name === 'Adding Availability' ? (
                        <MentorReviewAvailability />
                    ) : undefined}
                    {mentorStatuses[currentStep]?.name === 'Connecting Payout' ? (
                        <MentorReviewPayout />
                    ) : undefined}
                    {mentorStatuses[currentStep]?.name === 'Done' ? (
                        <MentorReviewDone />
                    ) : undefined}
                </Space>
            </Skeleton>
        </div>
    ) : (
        <Banner
            closeIcon={null}
            type='info'
            description='Please login first!'
        />
    );
};

export default MentorReview;