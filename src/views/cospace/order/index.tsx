import { useEffect, useState } from 'react';
import { List, Typography, Card, Space, Tag } from '@douyinfe/semi-ui';
import { Meeting } from '@/models/meeting';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { useParams } from 'react-router-dom';
import { getEntitySelf } from '@/api/models/generalEntity';
import { Order } from '@/models/order';

const OrderDetails = () => {
    const { id } = useParams();

    const { Title, Text, Paragraph } = Typography;
    const { Meta } = Card;

    const [ order, setOrder ] = useState<Order | null>(null);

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

    useEffect(() => {
        const numId = parseInt(id || '-1');
        if (numId > 0) {
            getEntitySelf('Order', numId)().send().then((result) => {
                setOrder(result);
            });
        }
    }, [id]);

    return (
        <div className='content-container'>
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
        </div>
    );
};

export default OrderDetails;