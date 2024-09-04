import { useEffect, useState } from 'react';
import { getStripeAccountSession } from '@/api/models/stripe';
import { loadConnectAndInitialize } from '@stripe/connect-js';
import { ConnectAccountManagement, ConnectComponentsProvider } from '@stripe/react-connect-js';
import { Space, Spin, Skeleton } from '@douyinfe/semi-ui';

const StripeAccountMgmt = () => {
    const [ stripeConnectInstance, setStripeConnectInstance ] = useState<any>(null);
    const [ loading, setLoading ] = useState(true);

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
            appearance: {
                overlays: 'drawer',
                variables: {
                    colorPrimary: '#082fd5',
                    fontFamily: 'verdana',
                },
            },
        }));

        setLoading(false);
    }, []);

    const placeholder = (
        <Space className='w-100' vertical align='center'>
            <Spin size='large' />
        </Space>
    );

    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            <ConnectComponentsProvider connectInstance={stripeConnectInstance}>
                <ConnectAccountManagement />
            </ConnectComponentsProvider>
        </Skeleton>

    );
};

export default StripeAccountMgmt;