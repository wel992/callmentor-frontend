import { getExpressDashboard, getStripeAccountSession } from '@/api/models/stripe';
import { Button, Space, Spin, Typography, Divider, TabPane, Tabs } from '@douyinfe/semi-ui';
import { loadConnectAndInitialize } from '@stripe/connect-js';
import { ConnectComponentsProvider, ConnectBalances, ConnectPayoutsList, ConnectPayments } from '@stripe/react-connect-js';
import React, { useState } from 'react';
const MentorDashboard = () => {
    const { Text } = Typography;
    const [ loading, setLoading ] = useState(false);

    const openDashboard = () => {
        setLoading(true);
        getExpressDashboard().send().then((result) => {
            window.open(result.url, '_blank');
            setLoading(false);
        });
    };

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

    return (
        <ConnectComponentsProvider connectInstance={stripeConnectInstance}>
            <Space vertical className='w-100' align='center'>
                <ConnectBalances />
                <Tabs type='line' className={'w-100'} keepDOM={false}>
                    <TabPane tab='Payout' itemKey='1'>
                        <ConnectPayoutsList />
                    </TabPane>
                    <TabPane tab='Payment' itemKey='2'>
                        <ConnectPayments />
                    </TabPane>
                </Tabs>
            </Space>
        </ConnectComponentsProvider>
        // <Space vertical className='w-100' align='center'>
        //     <Text>
        //         Open the dashboard to view your earnings and balance:
        //     </Text>
        //     <Button
        //         onClick={openDashboard}
        //         theme='solid'
        //         loading={loading}
        //     >
        //         Open Dashboard
        //     </Button>
        //     <Text style={{ marginBottom: '200px' }}>
        //     Powered by

    //         <Text link={{ href: 'https://stripe.com/en-ca' }} ><img
    //             src='https://cdn-icons-png.flaticon.com/128/5968/5968382.png'
    //             style={{ width: '50px', height: '50px', verticalAlign: 'middle', marginInline: '8px', marginBottom: '2px',
    //             }}
    //         />  </Text>

    //         <Divider layout='vertical' margin='15px' />    <span><Text link={{ href: 'https://stripe.com/en-ca/legal/consumer' }} >Term</Text></span>
    //         <Divider layout='vertical' margin='15px' />
    //         <span> <Text link={{ href: 'https://stripe.com/en-ca/privacy' }} >Policy</Text></span>

    //     </Text>

    // </Space>



    );
};

export default MentorDashboard;