import useCurrentUserStore from '@/store/currentUserStore';
import { Space, Row, Col, Banner, Typography, Collapse, List, Card } from '@douyinfe/semi-ui';
import { getEntitySelfPage } from '@/api/models/generalEntity';
import { Order } from '@/models/order';
import { useEffect, useState } from 'react';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import CospaceFileSystem from '@/views/cospace/fileSystem';

const Cospace = () => {
    const { Title, Text } = Typography;
    const { Meta } = Card;

    const currentUser = useCurrentUserStore(state => state.currentUser);
    const [ upcomingOrders, setUpcomingOrders ] = useState<Order[]>([]);
    const [ orderSelected, setOrderSelected ] = useState<Order | undefined>(undefined);

    const getPastOrderPage = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Completed,Cancelled',
        }).send();
    };

    const renderOrder = order => (
        <Card
            className='w-100'
            shadows='always'
            onClick={() => setOrderSelected(order)}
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
        />

    );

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
                <Col sm={24} md={8} >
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
                            />
                        </Collapse.Panel>
                    </Collapse>
                </Col>
                <Col sm={24} md={2} />
                <Col sm={24} md={14}>
                    {orderSelected
                        ? (
                            <CospaceFileSystem orderId={orderSelected.id} />)
                        : (
                            <Text>Select an order</Text>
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