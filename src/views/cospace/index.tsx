import useCurrentUserStore, { isLoggedIn } from '@/store/currentUserStore';
import { Space, Row, Col, Banner, Typography, Collapse, Card, Button, Modal, Avatar, Tooltip, Toast, Skeleton } from '@douyinfe/semi-ui';
import { getEntitySelfPage } from '@/api/models/generalEntity';
import { Order } from '@/models/order';
import { useEffect, useMemo, useState } from 'react';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import CospaceFileSystem from '@/views/cospace/fileSystem';
import useSocketStore from '@/store/socketStore';
import { approveOrder, rejectOrder, cancelOrder, rescheduleMeeting, acceptRescheduledMeeting, rejectRescheduledMeeting } from '@/api/models/order';
import TimeslotPicker from '@/components/timeslotPicker';
import moment from 'moment';
import { rescheduleMeetingFormData } from '@/views/cospace/rescheduleMeeting.form';
import FormBuilder from '@/components/formBuilder';
import useTimeslotPickerStore from '@/store/components/timeslotPickerStore';
import LoadingOverlay from 'react-loading-overlay-ts';
import { useNavigate } from 'react-router-dom';

const Cospace = () => {
    const { Title, Text } = Typography;
    const { Meta } = Card;

    const navigate = useNavigate();

    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { socket } = useSocketStore(state => state);
    const [ orderSelected, setOrderSelected ] = useState<Order | undefined>(undefined);
    const [ scrollParentUpcomingRef, setScrollParentUpcomingRef ] = useState<HTMLElement | undefined>(undefined);
    const [ scrollParentPendingRef, setScrollParentPendingRef ] = useState<HTMLElement | undefined>(undefined);
    const [ scrollParentPastRef, setScrollParentPastRef ] = useState<HTMLElement | undefined>(undefined);
    const [ rescheduleModalVisible, setRescheduleModalVisible ] = useState<boolean>(false);
    const [ rescheduleOrder, setrescheduleOrder ] = useState<any>(undefined);
    const [ timeslotInit, setTimeslotInit ] = useState<any>({ step: 0, data: undefined });
    const [ from, setFrom ] = useState<string>(moment().add(36, 'h').toISOString());
    const [ duration, setduration ] = useState<number>(60);
    const [ initialValues, setInitialValues ] = useState<any>(undefined);
    const [ rescheduleMeetingId, setRescheduleMeetingId ] = useState<number>(0);
    const { timeslotPicked } = useTimeslotPickerStore();
    const rescheduleMeetingForm = useMemo(() => rescheduleMeetingFormData(rescheduleOrder?.id), [rescheduleOrder]);
    const [ isOverlayActive, setIsOverlayActive ] = useState<boolean>(false);
    const [ loadingMessage, setLoadingMessage ] = useState<string>('Loading your content...');
    const [ isRescheduling, setIsRescheduling ] = useState<boolean>(false);
    const [ rescheduleApprovalModalVisible, setRescheduleApprovalModalVisible ] = useState<boolean>(false);
    const [ rescheduleApprovalFormData, setRescheduleApprovalFormData ] = useState<any>(undefined);
    const [ initialRescheduleApprovalValues, setInitialRescheduleApprovalValues ] = useState<any>(undefined);
    const [ isRescheduleApproving, setIsRescheduleApproving ] = useState<boolean>(false);

    const getPastOrderPageConst = (page = 1) => {
        return getEntitySelfPage('Order')({
            'page': page,
            'limit': 10,
            'filter.orderStatus.name': '$in:Completed,Cancelled,Rejected,Ended',
            'sortBy': 'meeting.start:DESC',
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

    const selectOrder = (order: Order) => {
        if (orderSelected) {
            // console.log('releasing access', orderSelected.id, false);
            socket.emit('fileaccess', {
                orderId: orderSelected.id,
                releaseAccess: false,
            });
        }
        setOrderSelected(order);
        // console.log('releasing access', order.id, true);
        socket.emit('fileaccess', {
            orderId: order.id,
            releaseAccess: true,
        });
    };

    const triggerAccept = (order: Order) => {
        Modal.confirm({
            title: 'Accept Order',
            content: (
                <Space vertical align='start'>
                    <Text>
                        Are you sure you want to <Text strong>accept</Text> this order?
                    </Text>
                </Space>
            ),
            onOk: () => accept(order),
            okText: 'OK',
            cancelText: 'Cancel',
        });
    };

    const triggerReject = (order: Order) => {
        Modal.confirm({
            title: 'Reject Order',
            content: (
                <Space vertical align='start'>
                    <Text>
                        Are you sure you want to <Text strong>reject</Text> this order?
                    </Text>
                </Space>
            ),
            onOk: () => reject(order),
            okText: 'OK',
            cancelText: 'Cancel',
        });
    };

    const accept = (order: Order) => {
        setIsOverlayActive(true);
        setLoadingMessage('Accepting...');
        approveOrder(order.id)().send().then(() => {
            setGetPendingApprovalOrderPage(() => getPendingApprovalOrderPageConst);
            setGetUpcomingOrderPage(() => getUpcomingOrderPageConst);
            setIsOverlayActive(false);
        }).catch((error) => {
            setIsOverlayActive(false);
        });
    };

    const reject = (order: Order) => {
        setIsOverlayActive(true);
        setLoadingMessage('Rejecting...');
        rejectOrder(order.id)().send().then(() => {
            setGetPendingApprovalOrderPage(() => getPendingApprovalOrderPageConst);
            setGetPastOrderPage(() => getPastOrderPageConst);
            setIsOverlayActive(false);
        }).catch((error) => {
            setIsOverlayActive(false);
        });
    };

    const triggerCancel = (order: Order) => {
        const twelveHoursLater = moment().add(12, 'h');
        const starts = order.meeting.map(m => moment(m.start)).sort((a, b) => a.diff(b));
        if (starts.length > 0 && starts[0].isSameOrAfter(twelveHoursLater)) {
            Modal.confirm({
                title: 'Cancel Order',
                content: (
                    <Space vertical align='start'>
                        <Text>
                            Are you sure you want to cancel this meeting?
                        </Text>
                        {currentUser && currentUser.mentorId && (
                            <Text size='small'>
                                Please check the <Text link size='small' onClick={() => window.open('/#/cancellation-policy', '_blank')}>cancellation policy</Text> before you proceed.
                            </Text>)}

                    </Space>
                ),
                onOk: () => cancel(order),
                okText: 'OK',
                cancelText: 'Cancel',
            });
        } else {
            if (currentUser && currentUser.menteeId) {
                Modal.warning({
                    title: 'Cancel Order',
                    content: 'The meeting will start in less than 12 hours. Canceling now will deduct 30% of the order price for the mentor\'s preparation.',
                    onOk: () => cancel(order),
                    okText: 'OK',
                    cancelText: 'Cancel',
                });
            } else {
                Modal.warning({
                    title: 'Cancel Order',
                    content: 'Canceling the meeting within 12 hours will harm the mentor\'s credit. Are you sure you want to cancel the meeting?',
                    onOk: () => cancel(order),
                    okText: 'OK',
                    cancelText: 'Cancel',
                });
            }
        }
    };

    const cancel = (order: Order) => {
        setIsOverlayActive(true);
        setLoadingMessage('Cancelling Order...');
        cancelOrder(order.id)().send().then(() => {
            setGetUpcomingOrderPage(() => getUpcomingOrderPageConst);
            setGetPastOrderPage(() => getPastOrderPageConst);
            setGetPendingApprovalOrderPage(() => getPendingApprovalOrderPageConst);
            setIsOverlayActive(false);
        }).catch((error) => {
            setIsOverlayActive(false);
        });
    };

    const startRescheduleApproval = (order) => {
        setInitialRescheduleApprovalValues(undefined);
        setRescheduleApprovalFormData(order?.meeting?.filter(m => m.meetingStatus?.name === 'Rescheduling').map(m => (
            {
                key: m.id,
                type: 'custom-radio',
                fieldName: (
                    <Space vertical align='start'>
                        <div>
                            {isoStringToLocale(m?.start)} - {isoStringToLocale(m?.end)}
                        </div>
                        <div>
                        Rescheduling to:
                        </div>
                        <div>
                            {isoStringToLocale(m?.rescheduledStart)} - {isoStringToLocale(m?.rescheduledEnd)}
                        </div>
                    </Space>
                ),
                options: [
                    {
                        label: 'Accept',
                        value: true,
                    },
                    {
                        label: 'Reject',
                        value: false,
                    },
                ],
                required: true,
            }
        )));
        setRescheduleApprovalModalVisible(true);
    };

    const handleRescheduleApprovalSubmit = (values) => {
        // console.log(values, Object.keys(values));
        setIsRescheduleApproving(true);
        Promise.all(Object.keys(values).map(id =>
            (values[id]
                ? acceptRescheduledMeeting(id)().send()
                : rejectRescheduledMeeting(id)().send()
            ),
        )).then(() => {
            setRescheduleApprovalModalVisible(false);
            // setGetPendingApprovalOrderPage(() => getPendingApprovalOrderPageConst);
            setGetUpcomingOrderPage(() => getUpcomingOrderPageConst);
        }).finally(() => {
            setIsRescheduleApproving(false);
        });
    };

    const selectRescheduleOrder = (order: Order) => {
        const twelveHoursLater = moment().add(12, 'h');
        const starts = order.meeting.map(m => moment(m.start)).sort((a, b) => b.diff(a));
        if (starts.length > 0 && starts[0].isBefore(twelveHoursLater)) {
            // the latest meeting is within 12 hours
            Modal.error({
                title: 'Reschedule Meeting',
                content: 'Sorry, you cannot reschedule the meeting within 12 hours of the start time.',
                hasCancel: false,
                okText: 'OK',
            });
            return;
        }
        setrescheduleOrder(order);
        setFrom(moment().add(36, 'h').toISOString());
        setRescheduleModalVisible(true);
        setInitialValues(undefined);
    };

    const onRescheduleMeetingChange = (values) => {
        // console.log(values);
        if (values.meeting) {
            setRescheduleMeetingId(values.meeting);
            setTimeslotInit({ step: 0, data: undefined });
            setFrom(moment().add(36, 'h').toISOString());
            const meeting = rescheduleOrder?.meeting.find(m => m.id === values.meeting);
            if (meeting) {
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
            !timeslotPicked) {
            return;
        }
        setIsRescheduling(true);
        rescheduleMeeting({
            meetingId: rescheduleMeetingId,
            start: timeslotPicked?.start,
        }).send().then((meeting) => {
            setGetPendingApprovalOrderPage(() => getPendingApprovalOrderPageConst);
            setGetUpcomingOrderPage(() => getUpcomingOrderPageConst);
            closeRescheduleModal();
        }).finally(() => {
            setIsRescheduling(false);
        });
    };

    const getOrderMeetingLink = (order: Order) => {
        const meetings = order.meeting
            .filter(m => new Date(m.end).getTime() >= new Date().getTime())
            .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
        if (meetings.length > 0) {
            return `/#${currentUser?.mentorId ? '/mentor' : ''}/zoom-meeting/${meetings[0].id}`;
        }
        return '';
    };

    const renderOrder = (order) => {
        const orderStatus = order?.orderStatus?.name?.toLowerCase().replace(' ', '');
        const isRescheduling = order?.meeting?.some(m => m.meetingStatus?.name === 'Rescheduling');
        const mentorName = `${order?.mentor?.user?.firstName} ${order?.mentor?.user?.lastName}`;
        const menteeName = `${order?.mentee?.user?.firstName} ${order?.mentee?.user?.lastName}`;
        return (
            <div className='w-100' onClick={() => selectOrder(order)} key={order.id}>
                <Card
                    key={order.id}
                    className={`w-100 order-card ${order.id === orderSelected?.id ? 'order-card-selected' : ''} order-card--${orderStatus}`}
                    shadows='always'
                    title={
                        <Meta
                            // title={`${order?.mentor?.user?.firstName} ${order?.mentor?.user?.lastName} & ${order?.mentee?.user?.firstName} ${order?.mentee?.user?.lastName}`}
                            title={
                                <Space>
                                    <Text
                                        link
                                        underline
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/mentor-profile/${order?.mentor?.id}/${mentorName.toLowerCase().replaceAll(' ', '-')}`, '_blank');
                                        }}
                                    >
                                        {mentorName}
                                    </Text>
                                    <Text>
                                        &
                                    </Text>
                                    <Text
                                        link
                                        underline
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/mentee-profile/${order?.mentee?.id}/${menteeName.toLowerCase().replaceAll(' ', '-')}`, '_blank');
                                        }}
                                    >
                                        {menteeName}
                                    </Text>
                                </Space>
                            }
                            description={(
                                <>
                                    <Text>
                                        {order?.service?.serviceType?.name}
                                    </Text>
                                    {order?.meeting?.map((m, index) => (
                                        <>
                                            <div>
                                                {order?.meeting?.length > 1 ? `Meeting ${index + 1}:` : ''}
                                            </div>
                                            <div>
                                                {isoStringToLocale(m?.start)} - {isoStringToLocale(m?.end)}
                                            </div>
                                            {m.meetingStatus.name === 'Rescheduling' && (
                                                <>
                                                    <div>
                                                        Rescheduling to:
                                                    </div>
                                                    <div>
                                                        {isoStringToLocale(m?.rescheduledStart)} - {isoStringToLocale(m?.rescheduledEnd)}
                                                    </div>
                                                </>
                                            )}
                                        </>
                                    ))}

                                </>

                            )}
                        />
                    }
                >
                    <Space wrap align='center'>
                        {orderStatus === 'upcoming' && getOrderMeetingLink(order) && (
                            <Button
                                type='tertiary'
                                className='no-bg-button'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(getOrderMeetingLink(order), '_blank');
                                }}
                            >
                            Join
                            </Button>
                        )}
                        <Button
                            type='tertiary'
                            className='no-bg-button'
                            onClick={(e) => {
                                e.stopPropagation();
                                window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/order-details/${order.id}`, '_blank');
                            }}
                        >
                        View Order
                        </Button>
                        {orderStatus === 'pendingapproval' &&
                        currentUser &&
                        currentUser.mentorId === order.mentorId && (
                            <Button
                                type='tertiary'
                                className='no-bg-button'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    triggerAccept(order);
                                }}
                            >
                            Accept
                            </Button>
                        )}
                        {orderStatus === 'pendingapproval' &&
                        currentUser &&
                        currentUser.mentorId === order.mentorId && (
                            <Button
                                theme='borderless'
                                type='danger'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    triggerReject(order);
                                }}
                            >
                            Reject
                            </Button>
                        )}
                        {['upcoming'].includes(orderStatus) &&
                        currentUser &&
                        currentUser.mentorId === order.mentorId &&
                        isRescheduling && (
                            <Button
                                type='tertiary'
                                className='no-bg-button'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    startRescheduleApproval(order);
                                }}
                            >
                            Decide Reschedule
                            </Button>
                        )}
                        {['upcoming'].includes(orderStatus) &&
                        currentUser &&
                        currentUser.menteeId === order.menteeId && (
                            <Button
                                type='tertiary'
                                className='no-bg-button'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    selectRescheduleOrder(order);
                                }}
                            >
                            Reschedule
                            </Button>
                        )}
                        {[ 'upcoming', 'pendingapproval' ].includes(orderStatus) &&
                        currentUser &&
                        currentUser.menteeId === order.menteeId && (
                            <Button
                                type='tertiary'
                                theme='borderless'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    triggerCancel(order);
                                }}
                            >
                            Cancel
                            </Button>
                        )}
                        {['upcoming'].includes(orderStatus) &&
                        currentUser &&
                        currentUser.mentorId === order.mentorId && (
                            <Button
                                type='tertiary'
                                theme='borderless'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    triggerCancel(order);
                                }}
                            >
                            Cancel
                            </Button>
                        )}
                        {[ 'ended', 'completed' ].includes(orderStatus) &&
                        currentUser &&
                        currentUser.menteeId === order.menteeId && (
                            <Button
                                type='tertiary'
                                className='no-bg-button'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/order-details/${order.id}?action=review`, '_blank');
                                }}
                            >
                                Review
                            </Button>
                        )}
                        {orderStatus === 'ended' &&
                        currentUser &&
                        currentUser.menteeId === order.menteeId && (
                            <Button
                                type='tertiary'
                                theme='borderless'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/order-details/${order.id}?action=report`, '_blank');
                                }}
                            >
                            Report
                            </Button>
                        )}
                    </Space>
                </Card>
            </div>
        );
    };

    useEffect(() => {
        getEntitySelfPage('Order')({
            'page': 1,
            'limit': 1,
            'filter.orderStatus.name': '$in:Upcoming,Pending Approval',
            'sortBy': 'orderStatusId:ASC,meeting.start:ASC',
        }).send().then((result) => {
            if (result?.data?.length > 0) {
                selectOrder(result.data[0]);
            }
        });
    }, []);

    useEffect(() => {
        if (currentUser && currentUser.id <= 0) {
            navigate('/login');
        }
    }, [currentUser]);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <Skeleton placeholder={placeholder} loading={!currentUser || currentUser.id <= 0} className='w-100'>
            <LoadingOverlay
                active={isOverlayActive}
                spinner
                text={loadingMessage}
                styles={{
                    overlay: base => ({
                        ...base,
                        background: 'rgba(255, 255, 255, 0.5)',
                        color: 'black',
                    }),
                }}
            >
                <Space vertical align='start' className='w-100' spacing={20}>
                    <br />
                    <Space align='center' className='w-100'>
                        <div className='w-100'>
                            <img src='/cospace.jpg' alt='Co-space' height='60' />
                        </div>
                        <Tooltip content='Meeting Preparation'>
                            {/* <Avatar
                            shape='square'
                            onClick={() => window.open('/#/meeting-prep', '_blank')}
                        >
                            <IconFile size='large' />
                        </Avatar> */}
                            <img
                                src='/docs.jpg'
                                onClick={() => window.open('/#/meeting-prep', '_blank')}
                                alt='Meeting Preparation'
                                className='clickable'
                                style={{ height: '40px' }}
                            />
                        </Tooltip>

                    </Space>
                    <Row gutter={[ 12, 12 ]} className='w-100'>
                        <Col
                            sm={24}
                            md={8}
                        >
                            <Collapse defaultActiveKey={[ '1', '2' ]}>
                                <Collapse.Panel header='Upcoming' itemKey='1'>
                                    <div
                                        style={{ maxHeight: '50vh', overflow: 'auto' }}
                                        ref={ref => setScrollParentUpcomingRef(ref || undefined)}
                                    >
                                        <InfiniteScrollList
                                            getPage={getUpcomingOrderPage}
                                            renderItem={renderOrder}
                                            emptyContent='No Upcoming Events'
                                            scrollParentRef={scrollParentUpcomingRef}
                                        />
                                    </div>
                                </Collapse.Panel>
                                <Collapse.Panel header='Pending' itemKey='2'>
                                    <div
                                        style={{ maxHeight: '50vh', overflow: 'auto' }}
                                        ref={ref => setScrollParentPendingRef(ref || undefined)}
                                    >
                                        <InfiniteScrollList
                                            getPage={getPendingApprovalOrderPage}
                                            renderItem={renderOrder}
                                            emptyContent='No Pending Approval Events'
                                            scrollParentRef={scrollParentPendingRef}
                                        />
                                    </div>

                                </Collapse.Panel>
                                <Collapse.Panel header='Past' itemKey='3'>
                                    <div
                                        style={{ maxHeight: '50vh', overflow: 'auto' }}
                                        ref={ref => setScrollParentPastRef(ref || undefined)}
                                    >
                                        <InfiniteScrollList
                                            getPage={getPastOrderPage}
                                            renderItem={renderOrder}
                                            emptyContent='No Past Events'
                                            scrollParentRef={scrollParentPastRef}
                                        />
                                    </div>
                                </Collapse.Panel>
                            </Collapse>

                        </Col>
                        <Col sm={24} md={2} />
                        <Col sm={24} md={14} style={{ height: '78vh', overflow: 'auto' }}>
                            {orderSelected
                                ? (
                                    <CospaceFileSystem orderId={orderSelected.id} />)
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
                        cancelButtonProps={{ disabled: isRescheduling }}
                        onCancel={closeRescheduleModal}
                        closable
                        fullScreen
                    >
                        <div
                            className='content-container'
                            style={{ height: '78vh', overflow: 'auto' }}
                        >
                            <Space
                                vertical
                                align='start'
                                className='w-100'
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
                        </div>
                    </Modal>
                    <Modal
                        title='Reschedule Meeting Approval'
                        visible={rescheduleApprovalModalVisible}
                        onCancel={() => setRescheduleApprovalModalVisible(false)}
                        closable
                        fullScreen
                        footer={<></>}
                    >
                        <div
                            className='content-container'
                            style={{ height: '78vh', overflow: 'auto' }}
                        >
                            <Space
                                vertical
                                align='start'
                                className='w-100'
                            >
                                <FormBuilder
                                    fieldConfigs={rescheduleApprovalFormData}
                                    initEntity={initialRescheduleApprovalValues}
                                    saving={isRescheduleApproving}
                                    handleSubmit={handleRescheduleApprovalSubmit}
                                />
                            </Space>
                        </div>
                    </Modal>
                </Space>
            </LoadingOverlay>
        </Skeleton>
    );
};

export default Cospace;