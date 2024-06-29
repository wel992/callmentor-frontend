import useMentorReviewStore, { updateMentorStatus } from '@/store/mentorReviewStore';
import { useEffect } from 'react';
import { Steps, Space, Button, Typography, Skeleton, Toast } from '@douyinfe/semi-ui';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import { getEntity, getEntityPage } from '@/api/models/generalEntity';
import { useParams } from 'react-router-dom';

const AdminMentorReview = () => {
    const { Text } = Typography;
    const { loading, mentorStatuses, currentStep, mentorReview, statusChanging } = useMentorReviewStore();
    const { id } = useParams();

    useEffect(() => {
        const numId = parseInt(id || '-1');
        if (numId > 0) {
            useMentorReviewStore.setState((state) => {
                state.loading = true;
            });
            getEntityPage('MentorStatus')({
                page: 1,
                limit: 1000,
            }).send().then((statusesResult) => {
                getEntity('MentorReview', numId)().send().then((mentorReview) => {
                    useMentorReviewStore.setState((state) => {
                        state.mentorStatuses = statusesResult.data;
                        state.mentorReview = mentorReview;
                        state.currentStep = statusesResult.data.findIndex(s => s.id === mentorReview.mentor.mentorStatusId);
                        state.loading = false;
                    });
                });
            });
        }
    }, [id]);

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
                    <MentorReviewUploading adminView />
                    {mentorStatuses && currentStep < mentorStatuses.length && mentorStatuses[currentStep].name === 'Reviewing' && (
                        <Space>
                            <Button
                                theme='solid'
                                type='primary'
                                size='large'
                                onClick={() => updateMentorStatus(mentorReview?.mentorId, 'Training', mentorStatuses)}
                                loading={statusChanging}
                            >
                                Approve
                            </Button>
                            <Button
                                className='no-bg-button'
                                type='danger'
                                size='large'
                                onClick={() => updateMentorStatus(mentorReview?.mentorId, 'Profiling', mentorStatuses)}
                                loading={statusChanging}
                            >
                            Reject
                            </Button>
                        </Space>
                    )}
                </Space>
            </Skeleton>
        </div>
    );
};

export default AdminMentorReview;