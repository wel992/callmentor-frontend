import { loadConnectAndInitialize } from '@stripe/connect-js';
import { ConnectComponentsProvider, ConnectAccountOnboarding } from '@stripe/react-connect-js';
import { useEffect, useState } from 'react';
import { getStripeAccountSession } from '@/api/models/stripe';
import { useNavigate } from 'react-router-dom';
import { Space, Button, Typography, Spin, Skeleton } from '@douyinfe/semi-ui';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { stripeAppearance } from '@/store/components/stripeStore';
import { skipToDone } from '@/store/mentorReviewStore';

const MentorReviewPayout = () => {
    const { Text } = Typography;
    const navigate = useNavigate();
    const [ stripeConnectInstance, setStripeConnectInstance ] = useState<any>(null);
    const [ loading, setLoading ] = useState(true);
    const [ showSkipForNow, setShowSkipForNow ] = useState(false);

    useEffect(() => {
        setLoading(true);

        const fetchClientSecret = async () => {
            // Fetch the AccountSession client secret
            try {
                const response = await getStripeAccountSession().send();
                return response.clientSecret;
            } catch (error) {
                console.error('Error fetching the client secret', error);
                return '';
            }
        };

        setStripeConnectInstance(loadConnectAndInitialize({
            // This is a placeholder - it should be replaced with your publishable API key.
            // Sign in to see your own test API key embedded in code samples.
            // Don’t submit any personally identifiable information in requests made with this key.
            publishableKey: import.meta.env.VITE_APP_STRIPE_PUBLISHABLE_KEY,
            fetchClientSecret: fetchClientSecret,
            appearance: stripeAppearance,
        }));

        setLoading(false);
        setTimeout(() => {
            setShowSkipForNow(true);
        }, 2000);
    }, []);

    const [ going, setGoing ] = useState(false);
    const goToServices = () => {
        setGoing(true);
        fetchCurrentUser().then((user) => {
            navigate('/mentor/services');
            setGoing(false);
        });
    };

    const placeholder = (
        <Space className='w-100' vertical align='center'>
            <Spin size='large' />
        </Space>
    );

    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100 h-100'>
            <div className='flex-vertical-space-between w-100'>
                <div className='w-100 flex-center'>
                    <Space vertical spacing='tight' className='w-100' style={{ maxWidth: '600px' }}>
                        {stripeConnectInstance && (
                            <ConnectComponentsProvider connectInstance={stripeConnectInstance}>
                                <ConnectAccountOnboarding
                                    onExit={() => {
                                        console.log('The account has exited onboarding');
                                        navigate('/mentor/stripe/callback');
                                    }}
                                    collectionOptions={{
                                        fields: 'currently_due',
                                        futureRequirements: 'omit',
                                    }}
                                />
                            </ConnectComponentsProvider>
                        )}

                        {showSkipForNow && (
                            <Text>You can skip Linking Payout for now and do it later.  </Text>
                        )}

                    </Space>
                </div>
                {showSkipForNow && (
                    <div className='w-100' style={{ textAlign: 'right' }}>
                        <Button
                            theme='solid'
                            type='primary'
                            loading={going}
                            onClick={skipToDone}
                            size='large'
                            className='wide-button'
                        >
                            Skip
                        </Button>
                    </div>

                )}


            </div>
        </Skeleton>

    );
};

export default MentorReviewPayout;