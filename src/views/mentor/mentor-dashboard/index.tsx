import { getEntitySelfPage } from '@/api/models/generalEntity';
import { getExpressDashboard, getStripeAccountSession } from '@/api/models/stripe';
import TableList from '@/components/tableList';
import { Button, Space, Spin, Typography, Divider, TabPane, Tabs, Skeleton } from '@douyinfe/semi-ui';
import { loadConnectAndInitialize } from '@stripe/connect-js';
import { ConnectComponentsProvider, ConnectBalances, ConnectPayoutsList, ConnectPayments } from '@stripe/react-connect-js';
import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { IconInfoCircle } from '@douyinfe/semi-icons';

const MentorDashboard = () => {
    const { Text } = Typography;
    const [ loading, setLoading ] = useState(true);

    // pending
    const getPendingOrderPageConst = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Upcoming,Ended',
        }).send().then((res) => {
            res.data = res.data.map((item) => {
                item.endAt = item.meeting.sort((a, b) => moment(b.end).diff(moment(a.end)))[0].end;
                return item;
            });
            return res;
        });
    };
    const [ getPendingOrderPage, setGetPendingOrderPage ] = useState(() => getPendingOrderPageConst);
    const [ fieldConfigs, setFieldConfigs ] = useState([
        {
            key: 'endAt',
            type: 'input',
            subType: 'datetime-local',
            fieldName: 'End At',
            required: true,
        },
        {
            key: 'menteeId',
            type: 'select',
            subType: 'Mentee',
            fieldName: 'Mentee',
            required: true,
        },
        {
            key: 'serviceId',
            type: 'select',
            subType: 'Service',
            fieldName: 'Service',
            required: true,
        },
        {
            key: 'orderStatusId',
            type: 'select',
            subType: 'OrderStatus',
            fieldName: 'Order Status',
            required: true,
        },
        {
            key: 'totalPrice',
            type: 'input',
            subType: 'text',
            fieldName: 'Total Price',
            required: true,
        },
    ]);

    // refunded
    const getRefundedOrderPageConst = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Refunded',
        }).send().then((res) => {
            res.data = res.data.map((item) => {
                item.refundedPrice = item.report.refundedPrice;
                item.endAt = item.meeting.sort((a, b) => moment(b.end).diff(moment(a.end)))[0].end;
                return item;
            });
            return res;
        });
    };
    const [ getRefundedOrderPage, setGetRefundedOrderPage ] = useState(() => getRefundedOrderPageConst);
    const [ fieldConfigsRefunded, setFieldConfigsRefunded ] = useState([
        {
            key: 'endAt',
            type: 'input',
            subType: 'datetime-local',
            fieldName: 'End At',
            required: true,
        },
        {
            key: 'menteeId',
            type: 'select',
            subType: 'Mentee',
            fieldName: 'Mentee',
            required: true,
        },
        {
            key: 'serviceId',
            type: 'select',
            subType: 'Service',
            fieldName: 'Service',
            required: true,
        },
        {
            key: 'orderStatusId',
            type: 'select',
            subType: 'OrderStatus',
            fieldName: 'Order Status',
            required: true,
        },
        {
            key: 'totalPrice',
            type: 'input',
            subType: 'text',
            fieldName: 'Total Price',
            required: true,
        },
        {
            key: 'refundedPrice',
            type: 'input',
            subType: 'text',
            fieldName: 'Refunded Price',
            required: true,
        },
    ]);

    const editFunc = (id: number) => {
        window.open(`/#/mentor/order-details/${id}`, '_blank');
    };

    const openDashboard = () => {
        setLoading(true);
        getExpressDashboard().send().then((result) => {
            window.open(result.url, '_blank');
            setLoading(false);
        });
    };

    const [ stripeConnectInstance, setStripeConnectInstance ] = useState<any>(null);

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
                <Space vertical className='w-100' align='start'>
                    <ConnectBalances />
                    <Space align='center'>
                        <IconInfoCircle />
                        <Text>
                        The total balance will be deposited into your bank account at the end of each month.
                        </Text>
                    </Space>
                    <Tabs type='line' className={'w-100'} keepDOM={false}>
                        <TabPane tab='Payout' itemKey='1'>
                            <ConnectPayoutsList />
                        </TabPane>
                        <TabPane tab='Pending' itemKey='2'>
                            <Space vertical align='start' className='w-100'>
                                <Space align='center'>
                                    <IconInfoCircle />
                                    <Text>
                                 The pending fee will be paid to you seven days after the session ends.
                                    </Text>
                                </Space>

                                <TableList
                                    fieldConfigs={fieldConfigs}
                                    getPage={getPendingOrderPage}
                                    editFunc={editFunc}
                                />
                            </Space>
                        </TabPane>
                        <TabPane tab='Payment' itemKey='3'>
                            <ConnectPayments />
                        </TabPane>
                        <TabPane tab='Refunded' itemKey='4'>
                            <TableList
                                fieldConfigs={fieldConfigsRefunded}
                                getPage={getRefundedOrderPage}
                                editFunc={editFunc}
                            />
                        </TabPane>
                    </Tabs>
                </Space>
            </ConnectComponentsProvider>
        </Skeleton>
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