import { useEffect, useState } from 'react';
import { List, Typography, Card, Space, Tag, Button, Toast, Skeleton, Col, Row } from '@douyinfe/semi-ui';
import { Meeting } from '@/models/meeting';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { useParams } from 'react-router-dom';
import { getEntitySelf } from '@/api/models/generalEntity';
import { Order } from '@/models/order';
import { approveOrder, acceptRescheduledMeeting, rejectRescheduledMeeting, rejectOrder } from '@/api/models/order';
import useCurrentUserStore from '@/store/currentUserStore';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import MenteeCard from '@/components/mentee-card/MenteeCard';
import { menteeToMenteeCardData } from '@/store/components/menteeCardStore';

const OrderDetails = () => {
    const { id } = useParams();

    const currentUser = useCurrentUserStore(state => state.currentUser);

    const { Title, Text, Paragraph } = Typography;
    const { Meta } = Card;

    const [ order, setOrder ] = useState<Order | null>(null);
    const [ loading, setLoading ] = useState(false);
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
            setLoading(true);
            getEntitySelf('Order', numId)().send().then((result) => {
                setOrder(result);
                setLoading(false);
            });
        }
    };

    useEffect(() => {
        init();
    }, [id]);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <div className='content-container'>
            <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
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
                                <Text strong>Mentor: {order?.mentor?.user?.firstName} {order?.mentor?.user?.lastName}</Text>
                                <Text strong>Mentee: {order?.mentee?.user?.firstName} {order?.mentee?.user?.lastName}</Text>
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
                                theme='solid'
                                size='large'
                                block
                                onClick={(e) => {
                                    accept(order);
                                }}
                                loading={accepting}
                                disabled={rejecting}
                            >
                            Accept
                            </Button>
                            <Button
                                className='no-bg-button'
                                type='danger'
                                size='large'
                                block
                                onClick={(e) => {
                                    reject(order);
                                }}
                                loading={rejecting}
                                disabled={accepting}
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

export default OrderDetails;