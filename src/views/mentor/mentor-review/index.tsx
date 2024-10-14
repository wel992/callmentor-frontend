import useMentorReviewStore from '@/store/mentorReviewStore';
import { useEffect, useState } from 'react';
import { Steps, Space, Skeleton, Banner, Card, Typography, Toast } from '@douyinfe/semi-ui';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import MentorReviewReviewing from '@/views/mentor/mentor-review/mentor-review-reviewing';
import MentorReviewTraining from '@/views/mentor/mentor-review/mentor-review-training';
import MentorReviewPayout from '@/views/mentor/mentor-review/mentor-review-payout';
import MentorReviewDone from '@/views/mentor/mentor-review/mentor-review-done';
import { getEntitySelf, getEntityPage } from '@/api/models/generalEntity';
import MentorReviewAvailability from '@/views/mentor/mentor-review/mentor-review-availability';

const MentorReview = () => {
    const { Title, Text } = Typography;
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
        <div className='auth-container'>
            <div className='main-container'>
                <br />
                <Card style={{ minHeight: '100vh' }}>
                    <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
                        <Space vertical={isMobile} align='start' className='w-100'>
                            <Space vertical align='center' spacing='loose'>
                                <Title heading={1}>Be Mentor</Title>
                                <Steps
                                    className={isMobile ? 'w-100' : ''}
                                    current={currentStep}
                                    direction='vertical'
                                >
                                    {mentorStatuses.map(ms => (

                                        <Steps.Step
                                            title={ms.name}
                                            key={ms.id}
                                            style={{
                                                display: isMobile && mentorStatuses[currentStep]?.name !== ms.name ? 'none' : '',
                                                border: '1px solid var(--semi-color-border)',
                                                marginBottom: '1rem',
                                            }}
                                        />
                                    ))}

                                </Steps>
                            </Space>
                            <div
                                className='w-100'
                                style={{ borderLeft: '1px solid var(--semi-color-border)', paddingLeft: '1rem', minHeight: '100vh' }}
                            >
                                <br />
                                <br />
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
                                {mentorStatuses[currentStep]?.name === 'Linking Payout' ? (
                                    <MentorReviewPayout />
                                ) : undefined}
                                {mentorStatuses[currentStep]?.name === 'Done' ? (
                                    <MentorReviewDone />
                                ) : undefined}
                            </div>
                        </Space>
                    </Skeleton>
                </Card>
                <br />
            </div>
        </div>
    );
};

export default MentorReview;