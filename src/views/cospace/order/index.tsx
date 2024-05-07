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

    const statusColor = {
        default: '',
        Upcoming: 'blue',
        Completed: 'green',
        Cancelled: 'yellow',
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
        <div>
            <Title heading={2}>Order Details</Title>
            <Space vertical>
                <Card title='Order Information'>
                    <Space vertical>
                        <Text strong>Order ID: {order?.id}</Text>
                        <Text strong>Order Status: <Tag color={'green'}>{order?.orderStatus?.name}</Tag></Text>
                        <Text strong>Order Date: {isoStringToLocale(order?.createdAt)}</Text>
                    </Space>
                </Card>
                <Card title='Meeting Information'>
                    <List
                        dataSource={order?.meeting}
                        renderItem={(item: Meeting) => (
                            <List.Item>
                                <Card>
                                    <Space vertical>
                                        <Text strong>Meeting ID: {item.id}</Text>
                                        <Text strong>Meeting Date: {isoStringToLocale(item.start)}</Text>
                                        <Text strong>Meeting Time: {isoStringToLocale(item.end)}</Text>
                                        <Text strong>Meeting Status: <Tag color={'blue'}>{item.meetingStatus?.name}</Tag></Text>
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