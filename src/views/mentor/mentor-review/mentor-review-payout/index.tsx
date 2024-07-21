import { loadConnectAndInitialize } from '@stripe/connect-js';
import { ConnectComponentsProvider, ConnectAccountOnboarding } from '@stripe/react-connect-js';
import { useState } from 'react';
import { getStripeAccountSession } from '@/api/models/stripe';
import { useNavigate } from 'react-router-dom';
import { Space, Button, Typography } from '@douyinfe/semi-ui';
import { fetchCurrentUser } from '@/store/currentUserStore';

const MentorReviewPayout = () => {
    const { Text } = Typography;
    const navigate = useNavigate();
    const [stripeConnectInstance] = useState(() => {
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

        return loadConnectAndInitialize({
            // This is a placeholder - it should be replaced with your publishable API key.
            // Sign in to see your own test API key embedded in code samples.
            // Don’t submit any personally identifiable information in requests made with this key.
            publishableKey: import.meta.env.VITE_APP_STRIPE_PUBLISHABLE_KEY,
            fetchClientSecret: fetchClientSecret,
            appearance: {
                overlays: 'drawer',
                variables: {
                    colorPrimary: '#082fd5',
                },
            },
        });
    });

    const [ going, setGoing ] = useState(false);
    const goToServices = () => {
        setGoing(true);
        fetchCurrentUser().then((user) => {
            navigate('/mentor/services');
            setGoing(false);
        });
    };

    return (
        <Space vertical className='w-100'>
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
            <br />
            <Button
                theme='solid'
                type='primary'
                loading={going}
                onClick={goToServices}
            >
                Skip Connecting Payout for Now
            </Button>
            <Text>You can start offering free sessions without connecting payout </Text>
        </Space>

    );
};

export default MentorReviewPayout;