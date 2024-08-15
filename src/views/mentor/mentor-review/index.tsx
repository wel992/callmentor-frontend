import useMentorReviewStore from '@/store/mentorReviewStore';
import { useEffect, useState } from 'react';
import { Steps, Space, Button, Typography, Skeleton } from '@douyinfe/semi-ui';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import MentorReviewReviewing from '@/views/mentor/mentor-review/mentor-review-reviewing';
import MentorReviewTraining from '@/views/mentor/mentor-review/mentor-review-training';
import MentorReviewPayout from '@/views/mentor/mentor-review/mentor-review-payout';
import MentorReviewDone from '@/views/mentor/mentor-review/mentor-review-done';
import { getEntitySelf, getEntityPage } from '@/api/models/generalEntity';
import { getStripeAccountLink } from '@/api/models/stripe';
import MentorReviewAvailability from '@/views/mentor/mentor-review/mentor-review-availability';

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
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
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
        <div className='main-container'>
            <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
                <Space vertical align='start' className='w-100'>
                    {![ 'Connecting Payout', 'Done' ].includes(mentorStatuses[currentStep]?.name) && <Steps
                        className='w-100'
                        current={currentStep}
                        direction={isMobile ? 'vertical' : 'horizontal'}
                    >
                        {mentorStatuses.map(ms => ![ 'Connecting Payout', 'Done' ].includes(ms.name) && (

                            <Steps.Step title={ms.name} key={ms.id} style={{
                                display: isMobile && mentorStatuses[currentStep]?.name !== ms.name ? 'none' : '',
                            }} />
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
                    //                         <Space className='w-100' vertical align='center'>
                    //                             <br />
                    //                             <Text>
                    //                         Please upload your banking information to continue.
                    //                             </Text>


                    //                             <Text size='normal' style={{ textAlign: 'center' }}>
                    //                         The payout feature is powered by
                    //                                 <Text link={{ href: 'https://stripe.com/en-ca' }} size='normal' ><img
                    //                                     src='https://cdn-icons-png.flaticon.com/128/5968/5968382.png'
                    //                                     style={{ width: '50px', height: '50px', verticalAlign: 'middle', marginInline: '5px', marginBottom: '1px',
                    //                                     }}
                    //                                 /></Text>. <br />Callmentor does not store any of your payout data.
                    //                             </Text>
                    //                             <br />
                    //                             <Button
                    //                                 onClick={() => redirectToStripe()}
                    //                                 loading={getting}
                    //                                 theme='solid'
                    //                             >
                    //                         Connect Payout
                    //                             </Button>

                    //                             <Text size='small' style={{ marginTop: '160px', color: 'grey' }}>
                    //                             Note: When connecting payouts, we are using Stripe test mode. Please follow these steps:
                    // Fill in your personal data and confirm.
                    // Use test banking information and confirm.
                    // Use the provided test document as your profile photo and confirm.
                    // The beta test will use test banking information, so all of your services will be free (even if you set a price for them).
                    //                             </Text>
                    //                         </Space>
                        <MentorReviewPayout />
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