import useCurrentUserStore from '@/store/currentUserStore';
import { Space, Row, Col, Banner, Typography, Collapse, List, Card, Button } from '@douyinfe/semi-ui';
import { getEntitySelfPage } from '@/api/models/generalEntity';
import { Order } from '@/models/order';
import { useEffect, useState } from 'react';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import CospaceFileSystem from '@/views/cospace/fileSystem';
import useSocketStore from '@/store/socketStore';
import { approveOrder, rejectOrder } from '@/api/models/order';

const Cospace = () => {
    const { Title, Text } = Typography;
    const { Meta } = Card;

    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { socket } = useSocketStore(state => state);
    const [ upcomingOrders, setUpcomingOrders ] = useState<Order[]>([]);
    const [ orderSelected, setOrderSelected ] = useState<Order | undefined>(undefined);
    const [ scrollParentRef, setScrollParentRef ] = useState<HTMLElement | undefined>(undefined);

    const getPastOrderPage = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Completed,Cancelled,Rejected',
        }).send();
    };

    const selectOrder = (order: Order) => {
        if (orderSelected) {
            console.log('releasing access', orderSelected.id, false);
            socket.emit('fileaccess', {
                orderId: orderSelected.id,
                releaseAccess: false,
            });
        }
        setOrderSelected(order);
        console.log('releasing access', order.id, true);
        socket.emit('fileaccess', {
            orderId: order.id,
            releaseAccess: true,
        });
    };

    const accept = (order: Order) => {
        approveOrder(order.id)().send().then(() => {
            order.orderStatus.name = 'Upcoming';
            setUpcomingOrders([...upcomingOrders]);
        });
    };

    const reject = (order: Order) => {
        rejectOrder(order.id)().send().then(() => {
            order.orderStatus.name = 'Rejected';
            const newUpcomingORders = upcomingOrders.filter(o => o.id !== order.id);
            setUpcomingOrders([...newUpcomingORders]);
        });
    };

    const getOrderMeetingLink = (order: Order) => {
        const meetings = order.meeting
            .filter(m => new Date(m.start).getTime() > new Date().getTime())
            .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
        if (meetings.length > 0) {
            return `/#${currentUser?.mentorId ? '/mentor' : ''}/zoom-meeting/${meetings[0].id}`;
        }
        return '';
    };

    const renderOrder = (order) => {
        const orderStatus = order?.orderStatus?.name?.toLowerCase().replace(' ', '');
        return (
            <Card
                key={order.id}
                className={`w-100 order-card--${orderStatus} ${order.id === orderSelected?.id ? 'border-color-primary' : ''}`}
                shadows='always'
                title={
                    <Meta
                        title={`${order?.mentor?.user?.firstName} ${order?.mentor?.user?.lastName} & ${order?.mentee?.user?.firstName} ${order?.mentee?.user?.lastName}`}
                        description={(
                            <>
                                <Text>
                                    {order?.service?.serviceType?.name}
                                </Text>
                                {order?.meeting?.map(m => (
                                    <div>
                                        {isoStringToLocale(m?.start)} - {isoStringToLocale(m?.end)}
                                    </div>
                                ))}

                            </>

                        )}
                    />
                }
            >
                <Space align='center'>
                    {orderStatus === 'upcoming' && getOrderMeetingLink(order) && (
                        <Button
                            size='large'
                            theme='solid'
                            onClick={() => window.open(getOrderMeetingLink(order), '_blank')}
                        >
                            Join
                        </Button>
                    )}
                    {orderStatus === 'pendingapproval' &&
                        currentUser &&
                        currentUser.mentorId === order.mentorId && (
                        <Button
                            size='large'
                            theme='solid'
                            className='bg-color-success'
                            onClick={() => accept(order)}
                        >
                            Approve
                        </Button>
                    )}
                    {orderStatus === 'pendingapproval' &&
                        currentUser &&
                        currentUser.mentorId === order.mentorId && (
                        <Button
                            size='large'
                            theme='solid'
                            type='danger'
                            onClick={() => reject(order)}
                        >
                            Reject
                        </Button>
                    )}
                    <Button
                        size='large'
                        onClick={() => selectOrder(order)}
                    >
                        View
                    </Button>
                </Space>
            </Card>
        );
    };

    useEffect(() => {
        getEntitySelfPage('Order')({
            'page': 1,
            'limit': 1000,
            'filter.orderStatus.name': '$in:Upcoming,Pending Approval',
        }).send().then((res) => {
            setUpcomingOrders(res.data);
        });
    }, []);

    return currentUser && currentUser.id > 0 ? (
        <Space vertical align='start' className='w-100'>
            <Title heading={3}>Co-space</Title>
            <Row gutter={[ 12, 12 ]} className='w-100'>
                <Col
                    sm={24}
                    md={8}
                >
                    <div
                        style={{ height: '85vh', overflow: 'auto' }}
                        ref={ref => setScrollParentRef(ref || undefined)}
                    >
                        <Collapse>
                            <Collapse.Panel header='Upcoming' itemKey='1'>
                                {upcomingOrders.length > 0 ? (
                                    renderOrder(upcomingOrders[0])
                                ) : (
                                    <Text>No Upcoming Orders</Text>
                                )}
                            </Collapse.Panel>
                            <Collapse.Panel header='pending' itemKey='2'>
                                {upcomingOrders.length > 1 ? (
                                    <List
                                        dataSource={upcomingOrders.slice(1)}
                                        renderItem={renderOrder}
                                    />
                                ) : (
                                    <Text>No Pending Orders</Text>
                                )}

                            </Collapse.Panel>
                            <Collapse.Panel header='Past' itemKey='3'>
                                <InfiniteScrollList
                                    getPage={getPastOrderPage}
                                    renderItem={renderOrder}
                                    emptyContent='No Past Orders'
                                    scrollParentRef={scrollParentRef}
                                />
                            </Collapse.Panel>
                        </Collapse>
                    </div>

                </Col>
                <Col sm={24} md={2} />
                <Col sm={24} md={14} style={{ height: '85vh', overflow: 'auto' }}>
                    {orderSelected
                        ? (
                            <CospaceFileSystem orderId={orderSelected.id} />)
                        : (
                            <Text>Please Select an Order First!</Text>
                        )}
                </Col>
            </Row>
        </Space>
    ) : (
        <Banner
            closeIcon={null}
            type='info'
            description='Please login first!'
        />
    );
};

export default Cospace;