import useMentorReviewStore from '@/store/mentorReviewStore';
import { useEffect, useState } from 'react';
import { Steps, Space, Button, Typography, Skeleton } from '@douyinfe/semi-ui';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import MentorReviewReviewing from '@/views/mentor/mentor-review/mentor-review-reviewing';
import MentorReviewTraining from '@/views/mentor/mentor-review/mentor-review-training';
import MentorReviewDone from '@/views/mentor/mentor-review/mentor-review-done';
import { getEntitySelf, getEntityPage } from '@/api/models/generalEntity';
import { getStripeAccountLink } from '@/api/models/stripe';

const MentorReview = () => {
    const { Text } = Typography;
    const { loading, mentorStatuses, currentStep } = useMentorReviewStore();

    const [ getting, setGetting ] = useState(false);

    const redirectToStripe = async () => {
        setGetting(true);
        getStripeAccountLink().send().then((result) => {
            setGetting(false);
            window.location.href = result.url;
        }).catch(() => {
            setGetting(false);
        });
    };

    useEffect(() => {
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
    }, []);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <div className='main-container'>
            <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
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
                    {mentorStatuses[currentStep]?.name === 'Uploading Banking' ? (
                        <Space className='w-100' vertical align='center'>
                            <br />
                            <Text>
                        Please upload your banking information to continue.
                            </Text>
                            <Button
                                onClick={() => redirectToStripe()}
                                loading={getting}
                                theme='solid'
                            >
                        Upload Banking Information
                            </Button>
                        </Space>
                    ) : undefined}
                    {mentorStatuses[currentStep]?.name === 'Done' ? (
                        <MentorReviewDone />
                    ) : undefined}
                </Space>
            </Skeleton>
        </div>
    );
};

export default MentorReview;