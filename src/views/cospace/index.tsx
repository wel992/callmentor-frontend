import useCurrentUserStore, { isLoggedIn } from '@/store/currentUserStore';
import { Space, Row, Col, Banner, Typography, Collapse, List, Card, Button, Modal } from '@douyinfe/semi-ui';
import { getEntitySelfPage } from '@/api/models/generalEntity';
import { Order } from '@/models/order';
import { useEffect, useMemo, useState } from 'react';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import CospaceFileSystem from '@/views/cospace/fileSystem';
import useSocketStore from '@/store/socketStore';
import { approveOrder, rejectOrder, cancelOrder, rescheduleMeeting } from '@/api/models/order';
import TimeslotPicker from '@/components/timeslotPicker';
import moment from 'moment';
import { rescheduleMeetingFormData } from '@/views/cospace/rescheduleMeeting.form';
import FormBuilder from '@/components/formBuilder';
import useTimeslotPickerStore from '@/store/components/timeslotPickerStore';
import LoadingOverlay from 'react-loading-overlay-ts';

const Cospace = () => {
    const { Title, Text } = Typography;
    const { Meta } = Card;

    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { socket } = useSocketStore(state => state);
    const [ orderSelected, setOrderSelected ] = useState<Order | undefined>(undefined);
    const [ isBin, setIsBin ] = useState<boolean>(false);
    const [ scrollParentRef, setScrollParentRef ] = useState<HTMLElement | undefined>(undefined);
    const [ rescheduleModalVisible, setRescheduleModalVisible ] = useState<boolean>(false);
    const [ rescheduleOrder, setrescheduleOrder ] = useState<any>(undefined);
    const [ timeslotInit, setTimeslotInit ] = useState<any>({ step: 0, data: undefined });
    const [ from, setFrom ] = useState<string>(moment().add(1, 'd').toISOString());
    const [ duration, setduration ] = useState<number>(60);
    const [ initialValues, setInitialValues ] = useState<any>(undefined);
    const [ rescheduleMeetingId, setRescheduleMeetingId ] = useState<number>(0);
    const { timeslotPicked } = useTimeslotPickerStore();
    const rescheduleMeetingForm = useMemo(() => rescheduleMeetingFormData(rescheduleOrder?.id), [rescheduleOrder]);
    const [ isOverlayActive, setIsOverlayActive ] = useState<boolean>(false);
    const [ loadingMessage, setLoadingMessage ] = useState<string>('Loading your content...');
    const [ isRescheduling, setIsRescheduling ] = useState<boolean>(false);
    const getPastOrderPageConst = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Completed,Cancelled,Rejected',
        }).send();
    };
    const [ getPastOrderPage, setGetPastOrderPage ] = useState(() => getPastOrderPageConst);
    const getPendingApprovalOrderPageConst = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Pending Approval',
        }).send();
    };
    const [ getPendingApprovalOrderPage, setGetPendingApprovalOrderPage ] = useState(() => getPendingApprovalOrderPageConst);
    const getUpcomingOrderPageConst = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Upcoming',
        }).send();
    };
    const [ getUpcomingOrderPage, setGetUpcomingOrderPage ] = useState(() => getUpcomingOrderPageConst);

    const getBinPageConst = (page = 1) => {
        return getEntitySelfPage('Order')({
            page: page,
            limit: 10,
        }).send();
    };
    const [ getBinPage, setGetBinPage ] = useState(() => getBinPageConst);

    const selectOrder = (order: Order, bin = false) => {
        if (orderSelected) {
            console.log('releasing access', orderSelected.id, false);
            socket.emit('fileaccess', {
                orderId: orderSelected.id,
                releaseAccess: false,
            });
        }
        setOrderSelected(order);
        setIsBin(bin);
        console.log('releasing access', order.id, true);
        socket.emit('fileaccess', {
            orderId: order.id,
            releaseAccess: true,
        });
    };

    const accept = (order: Order) => {
        setIsOverlayActive(true);
        setLoadingMessage('Accepting Order...');
        approveOrder(order.id)().send().then(() => {
            setGetPendingApprovalOrderPage(() => getPendingApprovalOrderPageConst);
            setGetUpcomingOrderPage(() => getUpcomingOrderPageConst);
            setIsOverlayActive(false);
        });
    };

    const reject = (order: Order) => {
        setIsOverlayActive(true);
        setLoadingMessage('Rejecting Order...');
        rejectOrder(order.id)().send().then(() => {
            setGetPendingApprovalOrderPage(() => getPendingApprovalOrderPageConst);
            setGetPastOrderPage(() => getPastOrderPageConst);
            setIsOverlayActive(false);
        });
    };

    const cancel = (order: Order) => {
        setIsOverlayActive(true);
        setLoadingMessage('Cancelling Order...');
        cancelOrder(order.id)().send().then(() => {
            setGetUpcomingOrderPage(() => getUpcomingOrderPageConst);
            setGetPastOrderPage(() => getPastOrderPageConst);
            setIsOverlayActive(false);
        });
    };

    const selectRescheduleOrder = (order: Order) => {
        setrescheduleOrder(order);
        setFrom(moment().add(1, 'd').toISOString());
        setRescheduleModalVisible(true);
        setInitialValues(undefined);
    };

    const onRescheduleMeetingChange = (values) => {
        console.log(values);
        if (values.meeting) {
            setRescheduleMeetingId(values.meeting);
            setTimeslotInit({ step: 0, data: undefined });
            const index = rescheduleOrder?.meeting
                .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
                .findIndex(m => m.id === values.meeting);
            if (index > 0) {
                const prevMeeting = rescheduleOrder?.meeting[index - 1];
                setFrom(moment(prevMeeting.end).add(2, 'd').toISOString());
            }
            if (index >= 0) {
                const meeting = rescheduleOrder?.meeting[index];
                setduration((new Date(meeting.end).getTime() - new Date(meeting.start).getTime()) / 1000 / 60);
            }
        }
    };

    const closeRescheduleModal = () => {
        setRescheduleMeetingId(0);
        setTimeslotInit({ step: 0, data: undefined });
        setRescheduleModalVisible(false);
    };

    const reschedule = () => {
        if (rescheduleMeetingId < 1 ||
            !timeslotPicked?.timeslot ||
            !timeslotPicked?.start
        ) {
            return;
        }
        setIsRescheduling(true);
        rescheduleMeeting({
            meetingId: rescheduleMeetingId,
            timeslot: timeslotPicked?.timeslot,
            start: timeslotPicked?.start,
        }).send().then((meeting) => {
            setGetUpcomingOrderPage(() => getUpcomingOrderPageConst);
            closeRescheduleModal();
            setIsRescheduling(false);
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
                className={`w-100 ${order.id === orderSelected?.id ? 'order-card-selected' : ''} order-card--${orderStatus}`}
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
                <Space wrap align='center'>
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
                    {[ 'upcoming', 'pendingapproval' ].includes(orderStatus) && (
                        <Button
                            size='large'
                            type='warning'
                            onClick={() => cancel(order)}
                        >
                            Cancel
                        </Button>
                    )}
                    {orderStatus === 'upcoming' && (
                        <Button
                            size='large'
                            onClick={() => selectRescheduleOrder(order)}
                        >
                            Reschedule
                        </Button>
                    )}
                    {/* <Button
                        size='large'
                        onClick={() => selectOrder(order)}
                    >
                        View
                    </Button> */}
                    <Button
                        size='large'
                        onClick={() => window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/order-details/${order.id}`, '_blank')}
                    >
                        View
                    </Button>
                </Space>
            </Card>
        );
    };

    const renderBinOrder = (order) => {
        const orderStatus = order?.orderStatus?.name?.toLowerCase().replace(' ', '');
        return (
            <div className='w-100' onClick={() => selectOrder(order, true)} >
                <Card
                    key={order.id}
                    className={`w-100 ${order.id === orderSelected?.id ? 'order-card-selected' : ''} order-card--${orderStatus}`}
                    shadows='always'
                    bodyStyle={{ padding: 0 }}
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
            </div>
        );
    };

    useEffect(() => {
        if (!isLoggedIn()) {
            return;
        }
    }, []);

    return currentUser && currentUser.id > 0 ? (
        <LoadingOverlay
            active={isOverlayActive}
            spinner
            text={loadingMessage}
        >
            <Space vertical align='start' className='w-100'>
                <Space align='center'>
                    <img src='/co.png' alt='Co-space' style={{ height: '24px' }} />
                    <Title heading={3}>space</Title>
                </Space>
                <Row gutter={[ 12, 12 ]} className='w-100'>
                    <Col
                        sm={24}
                        md={8}
                    >
                        <div
                            style={{ height: '85vh', overflow: 'auto' }}
                            ref={ref => setScrollParentRef(ref || undefined)}
                        >
                            <Collapse defaultActiveKey={['1']}>
                                <Collapse.Panel header='Upcoming' itemKey='1'>
                                    <InfiniteScrollList
                                        getPage={getUpcomingOrderPage}
                                        renderItem={renderOrder}
                                        emptyContent='No Upcoming Events'
                                        scrollParentRef={scrollParentRef}
                                    />
                                </Collapse.Panel>
                                <Collapse.Panel header='Pending' itemKey='2'>
                                    <InfiniteScrollList
                                        getPage={getPendingApprovalOrderPage}
                                        renderItem={renderOrder}
                                        emptyContent='No Pending Approval Events'
                                        scrollParentRef={scrollParentRef}
                                    />

                                </Collapse.Panel>
                                <Collapse.Panel header='Past' itemKey='3'>
                                    <InfiniteScrollList
                                        getPage={getPastOrderPage}
                                        renderItem={renderOrder}
                                        emptyContent='No Past Events'
                                        scrollParentRef={scrollParentRef}
                                    />
                                </Collapse.Panel>
                                <Collapse.Panel header='Bin' itemKey='4'>
                                    <InfiniteScrollList
                                        getPage={getBinPage}
                                        renderItem={renderBinOrder}
                                        emptyContent='No Events'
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
                                <CospaceFileSystem orderId={orderSelected.id} isBin={isBin} />)
                            : (
                                <div className='w-100' style={{ textAlign: 'center' }}>
                                    <Text>Please Select an Event First!</Text>
                                </div>

                            )}
                    </Col>
                </Row>
                <Modal
                    title='Reschedule Meeting'
                    visible={rescheduleModalVisible}
                    onOk={reschedule}
                    confirmLoading={isRescheduling}
                    cancelLoading={isRescheduling}
                    onCancel={closeRescheduleModal}
                    closable={false}
                    fullScreen
                >
                    <Space
                        vertical
                        align='start'
                        className='w-100'
                        style={{ height: '85vh', overflow: 'auto' }}
                    >
                        <FormBuilder
                            fieldConfigs={rescheduleMeetingForm}
                            initEntity={initialValues}
                            saving={false}
                            onChange={onRescheduleMeetingChange}
                        />
                        {rescheduleMeetingId > 0 && (
                            <TimeslotPicker
                                mentorId={rescheduleOrder?.mentorId}
                                serviceId={rescheduleOrder?.serviceId}
                                duration={duration}
                                initTimeslot={timeslotInit}
                                from={from}
                                zIndex={1000}
                            />
                        )}

                    </Space>
                </Modal>
            </Space>
        </LoadingOverlay>
    ) : (
        <Banner
            closeIcon={null}
            type='info'
            description='Please login first!'
        />
    );
};

export default Cospace;