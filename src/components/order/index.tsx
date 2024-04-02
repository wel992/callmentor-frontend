import { getOrderDetails } from '@/api/models/order';
import useOrderStore from '@/store/components/orderStore';
import { useEffect } from 'react';
import { List, Typography, Card, Space, Tag } from '@douyinfe/semi-ui';
import { Meeting } from '@/models/meeting';
import { isoStringToLocale } from '@/utils/dateTimeHelper';

const Order = ({ orderId }) => {
    const { Title, Text, Paragraph } = Typography;
    const { Meta } = Card;
    const order = useOrderStore(state => state.order);
    const meetings = useOrderStore(state => state.meetings);
    const total = useOrderStore(state => state.total);

    const statusColor = {
        default: '',
        Upcoming: 'blue',
        Completed: 'green',
        Cancelled: 'yellow',
    };

    const calculateTotal = (meetings: Meeting[]) => {
        let retVal = 0;
        for (const meeting of meetings) {
            // retVal += parseFloat((meeting.service?.price || 0).toString());
            retVal += 0;
        }
        useOrderStore.setState((state) => {
            state.total = retVal;
        });
    };

    useEffect(() => {
        if (orderId && orderId > 0) {
            getOrderDetails(orderId)().send().then((result) => {
                useOrderStore.setState((state) => {
                    state.order = result.order;
                    state.meetings = result.meetings;
                });
                calculateTotal(result.meetings);
            });
        }
    }, [orderId]);

    return (
        <></>
        // <List
        //     className='w-100'
        //     header={<Title heading={5}>order #{order?.id}</Title>}
        //     footer={<div>
        //         <Text>Total: </Text>
        //         <Text strong className='color-primary'>${total.toFixed(2)}</Text>
        //     </div>}
        //     bordered
        //     dataSource={meetings}
        //     renderItem={item =>
        //         (<List.Item>
        //             <Card
        //                 className='w-100'
        //                 title={
        //                     <Meta
        //                         title={item.service?.serviceType?.name}
        //                         description={`${isoStringToLocale(item?.start)} -
        //                                                         ${isoStringToLocale(item?.end)}`}
        //                     />
        //                 }
        //                 headerExtraContent={
        //                     <Space vertical align='end'>
        //                         <Text strong className='color-primary'>
        //                             {/* ${item.service?.price} */} 0
        //                         </Text>
        //                         <Tag
        //                             color={statusColor[item.meetingStatus?.name || 'default']}
        //                         >
        //                             {item.meetingStatus?.name}
        //                         </Tag>
        //                     </Space>
        //                 }
        //                 bodyStyle={{ padding: '0' }}
        //             />
        //         </List.Item>)}
        // />
    );
};

export default Order;