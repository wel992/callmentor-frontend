import { useEffect, useState } from 'react';
import { List, Typography, Card, Space, Tag, Button, Toast, Skeleton, Modal, Banner } from '@douyinfe/semi-ui';
import { Meeting } from '@/models/meeting';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import { Order } from '@/models/order';
import { approveOrder, acceptRescheduledMeeting, rejectRescheduledMeeting, rejectOrder, createReport } from '@/api/models/order';
import useCurrentUserStore from '@/store/currentUserStore';
import FormBuilder from '@/components/formBuilder';
import { responseFormMetadata, reviewFormMetadata } from '@/views/cospace/order/review.form';
import ReviewComponent from '@/components/review';
import { reportFormData } from '@/views/cospace/order/report.form';
import { orderStatusColor, meetingStatusColor } from '@/store/orderStore';

const OrderDetails = () => {
    const { id } = useParams();

    const currentUser = useCurrentUserStore(state => state.currentUser);

    const [ searchParams, setSearchParams ] = useSearchParams();
    const location = useLocation();
    const navigate = useNavigate();

    const { Title, Text, Paragraph } = Typography;
    const { Meta } = Card;

    const [ order, setOrder ] = useState<Order | null>(null);
    const [ loading, setLoading ] = useState(false);
    const [ accepting, setAccepting ] = useState(false);
    const [ rejecting, setRejecting ] = useState(false);
    const [ reviewModalVisible, setReviewModalVisible ] = useState(false);
    const [ initEntity, setInitEntity ] = useState<any>(null);
    const [ formData, setFormData ] = useState<any>(null);
    const [ saving, setSaving ] = useState(false);

    const [ reportModalVisible, setReportModalVisible ] = useState<boolean>(false);
    const [ initialReport, setInitialReport ] = useState<any>(undefined);
    const [ reporting, setReporting ] = useState<boolean>(false);

    const removeSearchParams = () => {
        if (location.search) {
            navigate(location.pathname);
        }
    };

    const canResponse = (user, order) => {
        return user && user.mentorId && order && order.review;
    };

    const canReport = (user, order) => {
        return user && user.menteeId && order && !order.report && ['Ended'].includes(order.orderStatus?.name);
    };

    const ifOrderMentor = (order, user) => {
        return order && user && order.mentorId === user.mentorId;
    };

    const ifOrderMentee = (order, user) => {
        return order && user && order.menteeId === user.menteeId;
    };

    const accept = (order) => {
        setAccepting(true);
        approveOrder(order.id)().send().then(() => {
            init();
            Toast.success('Order accepted');
            setAccepting(false);
        });
    };

    const reject = (order) => {
        setRejecting(true);
        rejectOrder(order.id)().send().then(() => {
            init();
            Toast.success('Order rejected');
            setRejecting(false);
        });
    };

    const acceptReschedule = (meetingId) => {
        setLoading(true);
        acceptRescheduledMeeting(meetingId)().send().then(() => {
            init();
            Toast.success('Reschedule accepted');
        });
    };

    const rejectReschedule = (meetingId) => {
        setLoading(true);
        rejectRescheduledMeeting(meetingId)().send().then(() => {
            init();
            Toast.success('Reschedule rejected');
        });
    };

    const review = () => {
        setReviewModalVisible(true);
        setFormData(reviewFormMetadata);
        setInitEntity({
            id: order?.id,
            review: order?.review,
        });
    };

    const response = () => {
        setReviewModalVisible(true);
        setFormData(responseFormMetadata);
        setInitEntity({
            id: order?.id,
            mentorReviewResponse: order?.mentorReviewResponse,
        });
    };

    const handleSubmit = (values) => {
        setSaving(true);
        if (currentUser && currentUser.mentorId) {
            values.responseAt = new Date();
        } else {
            values.reviewAt = new Date();
        }
        updateEntitySelf('Order')(values).send().then(() => {
            Toast.success(currentUser && currentUser.mentorId ? 'Response sent' : 'Review sent');
            setReviewModalVisible(false);
            removeSearchParams();
            init();
        }).finally(() => {
            setSaving(false);
        });
    };

    const report = () => {
        setInitialReport({ orderId: order?.id });
        setReportModalVisible(true);
    };

    const submitReport = (values) => {
        // console.log(values);
        setReporting(true);
        createReport(values).send().then(() => {
            setReportModalVisible(false);
            removeSearchParams();
            init();
            Toast.success('Report submitted successfully');
        }).finally(() => {
            setReporting(false);
        });
    };

    const init = () => {
        const numId = parseInt(id || '-1');
        if (numId > 0 && currentUser && currentUser.id > 0) {
            setLoading(true);
            getEntitySelf('Order', numId)().send().then((result) => {
                setOrder(result);
                setLoading(false);
            });
        }
    };

    useEffect(() => {
        init();
    }, [ id, currentUser ]);

    useEffect(() => {
        const action = searchParams.get('action');
        // console.log(action, location);
        if (currentUser && order) {
            switch (action) {
            case 'review':
                if (currentUser && currentUser.menteeId) {
                    review();
                    return;
                }
                if (canResponse(currentUser, order)) {
                    response();
                    return;
                }
                break;
            case 'report':
                if (canReport(currentUser, order)) {
                    report();
                    return;
                }
                break;
            default:
                break;
            }
            removeSearchParams();
        }
    }, [ currentUser, order ]);


    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return currentUser && currentUser.id > 0 ? (
        <div className='content-container'>
            <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
                <Space vertical align='start' className='w-100'>
                    <Title heading={3}>Order Details for {order?.service?.serviceType?.name}</Title>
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
                                                {
                                                    item.meetingStatus?.name === 'Rescheduling' && (
                                                        <>
                                                            <Text strong>Rescheduling Start: {isoStringToLocale(item.rescheduledStart)}</Text>
                                                            <Text strong>Rescheduling End: {isoStringToLocale(item.rescheduledEnd)}</Text>
                                                            <Space wrap align='center'>
                                                                <Button
                                                                    type='primary'
                                                                    theme='solid'
                                                                    size='large'
                                                                    onClick={(e) => {
                                                                        acceptReschedule(item.id);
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
                                                                    onClick={(e) => {
                                                                        rejectReschedule(item.id);
                                                                    }}
                                                                    loading={rejecting}
                                                                    disabled={accepting}
                                                                >
                                                                    Reject
                                                                </Button>
                                                            </Space>
                                                        </>
                                                    )
                                                }
                                            </Space>
                                        </Card>
                                    </List.Item>
                                )}
                            />
                        </Card>
                    </Space>
                    {order && order.orderStatus?.name === 'Pending Approval' &&
                currentUser && currentUser.mentorId && (
                        <Space wrap align='center' className='w-100'>
                            <Button
                                type='primary'
                                theme='solid'
                                size='large'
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
                    {order && [ 'Ended', 'Completed' ].includes(order.orderStatus?.name) && (
                        <>
                            <Card
                                title={(
                                    <Space>
                                        <Title heading={6}>Review</Title>
                                        {canResponse(currentUser, order) && (
                                            <Button
                                                type='tertiary'
                                                className='no-bg-button'
                                                onClick={response}
                                            >
                                                {order.mentorReviewResponse ? 'Edit Response' : 'Add Response'}
                                            </Button>
                                        )}
                                        {ifOrderMentee(currentUser, order) && (
                                            <Button
                                                type='tertiary'
                                                className='no-bg-button'
                                                onClick={review}
                                            >
                                                {order.review ? 'Edit Review' : 'Add Review'}
                                            </Button>
                                        )}
                                        {canReport(currentUser, order) && (
                                            <Button
                                                type='tertiary'
                                                theme='borderless'
                                                onClick={() => report()}
                                            >
                                            Report
                                            </Button>
                                        )}
                                    </Space>
                                )}
                                className='w-100'
                            >
                                <ReviewComponent
                                    review={order.review}
                                    response={order.mentorReviewResponse}
                                    responseAt={order.responseAt}
                                />
                            </Card>
                            {ifOrderMentee(currentUser, order) && order && order.report && (
                                <Banner
                                    type='warning'
                                    description='Callmentor has received your report and will take necessary actions. Thank you for your feedback.'
                                    className='w-100'
                                    closeIcon={null}
                                />
                            )}
                        </>
                    )}
                </Space>
                <Modal
                    fullScreen
                    visible={reviewModalVisible}
                    footer={<></>}
                    onCancel={() => {
                        setReviewModalVisible(false);
                        removeSearchParams();
                    }}
                >
                    <div className='content-container' style={{ height: '78vh', overflow: 'auto' }}>
                        <Space
                            vertical
                            align='start'
                            className='w-100'
                        >
                            {ifOrderMentor(currentUser, order) && (
                                <Card title='Mentee Review' className='w-100'>
                                    <ReviewComponent
                                        review={order?.review}
                                        response={undefined}
                                        responseAt={undefined}
                                    />
                                </Card>
                            )}
                            <FormBuilder
                                fieldConfigs={formData}
                                initEntity={initEntity}
                                handleSubmit={handleSubmit}
                                saving={saving}
                                saveButtonText='Submit'
                            />
                        </Space>
                    </div>

                </Modal>
                <Modal
                    title='Report'
                    visible={reportModalVisible}
                    onCancel={() => {
                        setReportModalVisible(false);
                        removeSearchParams();
                    }}
                    footer={<></>}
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
                                fieldConfigs={reportFormData}
                                initEntity={initialReport}
                                saving={reporting}
                                saveButtonText='Submit Report'
                                handleSubmit={submitReport}
                            />
                        </Space>
                    </div>
                </Modal>
            </Skeleton>
        </div>
    ) : (
        <Banner
            closeIcon={null}
            type='info'
            description='Please login first!'
        />
    );
};

export default OrderDetails;