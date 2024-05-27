import { useEffect, useState } from 'react';
import { List, Typography, Card, Space, Tag, Button, Toast } from '@douyinfe/semi-ui';
import { Meeting } from '@/models/meeting';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { useParams } from 'react-router-dom';
import { getEntitySelf } from '@/api/models/generalEntity';
import { Order } from '@/models/order';
import { approveOrder, acceptRescheduledMeeting, rejectRescheduledMeeting, rejectOrder } from '@/api/models/order';
import useCurrentUserStore from '@/store/currentUserStore';

const OrderDetails = () => {
    const { id } = useParams();

    const currentUser = useCurrentUserStore(state => state.currentUser);

    const { Title, Text, Paragraph } = Typography;
    const { Meta } = Card;

    const [ order, setOrder ] = useState<Order | null>(null);
    const [ accepting, setAccepting ] = useState(false);
    const [ rejecting, setRejecting ] = useState(false);

    const orderStatusColor = {
        'default': '',
        'Unpaid': 'pink',
        'Upcoming': 'blue',
        'Ended': 'light-green',
        'Completed': 'green',
        'Cancelled': 'yellow',
        'Pending Approval': 'light-blue',
        'Rejected': 'red',
    };

    const meetingStatusColor = {
        default: '',
        Upcoming: 'blue',
        Completed: 'green',
        Cancelled: 'yellow',
        Rescheduling: 'light-blue',
    };

    const accept = (order) => {
        const reschedulingMeeting = order.meeting.find(m => m.meetingStatus?.name === 'Rescheduling');
        let acceptAction = approveOrder(order.id);
        if (reschedulingMeeting) {
            acceptAction = acceptRescheduledMeeting(reschedulingMeeting.id);
        }
        setAccepting(true);
        acceptAction().send().then(() => {
            init();
            Toast.success('Order accepted');
            setAccepting(false);
        });
    };

    const reject = (order) => {
        const reschedulingMeeting = order.meeting.find(m => m.meetingStatus?.name === 'Rescheduling');
        let rejectAction = rejectOrder(order.id);
        if (reschedulingMeeting) {
            rejectAction = rejectRescheduledMeeting(reschedulingMeeting.id);
        }
        setRejecting(true);
        rejectAction().send().then(() => {
            init();
            Toast.success('Order rejected');
            setRejecting(false);
        });
    };

    const init = () => {
        const numId = parseInt(id || '-1');
        if (numId > 0) {
            getEntitySelf('Order', numId)().send().then((result) => {
                setOrder(result);
            });
        }
    };

    useEffect(() => {
        init();
    }, [id]);

    return (
        <div className='content-container'>
            <Space vertical align='start' className='w-100'>
                <Title heading={3}>Order Details</Title>
                <Space vertical className='w-100'>
                    <Card title='Order Information' className='w-100'>
                        <Space vertical className='w-100'>
                            <Text strong>Order ID: {order?.id}</Text>
                            <Text strong>Order Status:
                                <Tag color={orderStatusColor[order?.orderStatus?.name || 'default']}>
                                    {order?.orderStatus?.name}
                                </Tag>
                            </Text>
                            <Text strong>Order Date: {isoStringToLocale(order?.createdAt)}</Text>
                            <Text strong>Price: ${order?.totalPrice.toFixed(2)}</Text>
                        </Space>
                    </Card>
                    <Card title='Meeting Information' className='w-100'>
                        <List
                            className='w-100'
                            dataSource={order?.meeting}
                            renderItem={(item: Meeting) => (
                                <List.Item>
                                    <Card className='w-100'>
                                        <Space vertical className='w-100'>
                                            <Text strong>Meeting ID: {item.id}</Text>
                                            <Text strong>Start: {isoStringToLocale(item.start)}</Text>
                                            <Text strong>End: {isoStringToLocale(item.end)}</Text>
                                            <Text strong>Meeting Status:
                                                <Tag color={meetingStatusColor[item.meetingStatus?.name || 'default']}>
                                                    {item.meetingStatus?.name}
                                                </Tag>
                                            </Text>
                                        </Space>
                                    </Card>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Space>
                {order && order.orderStatus?.name === 'Pending Approval' &&
                currentUser && currentUser.mentorId && currentUser.mentorId > 0 && (
                    <Space wrap align='center' className='w-100'>
                        <Button
                            type='primary'
                            className='cospace-action-button'
                            size='large'
                            block
                            onClick={(e) => {
                                accept(order);
                            }}
                        >
                            Accept
                        </Button>
                        <Button
                            theme='borderless'
                            type='danger'
                            onClick={(e) => {
                                reject(order);
                            }}
                        >
                            Reject
                        </Button>
                    </Space>
                )}
            </Space>
        </div>
    );
};

export default OrderDetails;