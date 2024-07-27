import Resumes from '@/views/cart/checkout/resumes';
import { Banner, Button, Card, Col, Row, Skeleton, Space, Steps, Toast, Typography } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import useResumesStore from '@/store/components/resumesStore';
import { useParams, useNavigate } from 'react-router-dom';
import { getEntity } from '@/api/models/generalEntity';
import { Service } from '@/models/service';
import Payment from '@/components/payment';
import { Mentor } from '@/models/mentor';
import TimeslotPicker from '@/components/timeslotPicker';
import useTimeslotPickerStore from '@/store/components/timeslotPickerStore';
import { createOrder } from '@/api/models/order';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import { servicePriceDisplay, getServiceTypeConfig } from '@/store/components/mentorServiceStore';
import moment from 'moment';
import Comments from '@/views/cart/checkout/comments';
import useCommentsStore from '@/store/components/commentsStore';

const Checkout = () => {
    const navigate = useNavigate();
    const { Meta } = Card;
    const { Title, Paragraph, Text } = Typography;
    const { serviceId } = useParams();
    const { resumeSelected } = useResumesStore();
    const { comment } = useCommentsStore();
    const [ steps, setSteps ] = useState<any[]>([]);
    const [ stepsLoading, setStepsLoading ] = useState(false);
    const [ currentStep, setCurrentStep ] = useState(0);
    const [ service, setService ] = useState<Service | undefined>(undefined);
    const [ mentor, setMentor ] = useState<Mentor | undefined>(undefined);
    const [ checkoutResult, setCheckoutResult ] = useState<any[]>([]);
    const [ paymentSessionId, setPaymentSessionId ] = useState<string | undefined>(undefined);
    const { timeslotPicked } = useTimeslotPickerStore();
    const [ timeslotInit, setTimeslotInit ] = useState<any>({ step: 0, data: undefined });
    const [ creatingOrder, setCreatingOrder ] = useState(false);
    const [ from, setFrom ] = useState<string>(moment().add(36, 'h').toISOString());
    const [ time, setTime ] = useState('15:00');
    const [ intervalId, setIntervalId ] = useState<NodeJS.Timeout | undefined>(undefined);
    const [ startChecking, setStartChecking ] = useState(false);

    const nextOrBack = async (offset) => {
        setStartChecking(true);
        const newStep = currentStep + offset;

        if (newStep < 0 || newStep > steps.length + 1) {
            return;
        }

        const newCheckoutResult = [...checkoutResult];
        if (currentStep < steps.length) {
            switch (steps[currentStep].type) {
            case 'resume':
                if (steps[currentStep].required && !resumeSelected && offset > 0) {
                    return;
                }
                if (resumeSelected && steps[currentStep].minWordCount && resumeSelected.wordCount < steps[currentStep].minWordCount) {
                    return;
                }
                newCheckoutResult[currentStep].data = resumeSelected;
                break;
            case 'meeting':
                if ((!timeslotPicked) && offset > 0) {
                    return;
                }
                // console.log('timeslotPicked', timeslotPicked);
                newCheckoutResult[currentStep].data = timeslotPicked;
                break;
            default:
                break;
            }
        }

        if (newStep === steps.length + 1) {
            // comment -> payment
            // console.log('checkoutResult', newCheckoutResult);
            if (!comment) {
                return;
            }
            setCreatingOrder(true);
            createOrder({
                serviceId: serviceId,
                comment: comment,
                checkoutResult: newCheckoutResult,
            }).send().then((paymentInfo) => {
                setPaymentSessionId(paymentInfo.payment_session_id);
                setCreatingOrder(false);

                if (service && service.price === 0) {
                    navigate(`/order-placed/${paymentInfo.payment_session_id}`);
                    return;
                }

                setCurrentStep(newStep);
                if (intervalId) {
                    clearInterval(intervalId);
                }
                const newIntervalId = setInterval(() => {
                    const now = moment();
                    const end = moment(paymentInfo.createdAt).add(15, 'm');
                    const diff = end.diff(now);
                    if (diff <= 0) {
                        clearInterval(newIntervalId);
                        setTime('00:00');
                        navigate('/');
                        return;
                    }
                    const duration = moment.duration(diff);
                    setTime(`${duration.minutes()}:${duration.seconds()}`);
                }, 1000);
                setIntervalId(newIntervalId);
            }).catch((e) => {
                setCreatingOrder(false);
            });
            return;
        }

        if (newStep < steps.length) {
            switch (steps[newStep].type) {
            case 'meeting':
            // console.log('checkoutResult[newStep]?.data', newCheckoutResult[newStep]?.data);
                const newFrom = calculateFrom(newStep, newCheckoutResult);
                setFrom(newFrom);
                if (newCheckoutResult[newStep]?.data?.start) {
                    if (moment(newFrom).isAfter(moment(newCheckoutResult[newStep]?.data?.start))) {
                        newCheckoutResult[newStep].data = undefined;
                    }
                }
                setTimeslotInit({
                    step: newStep,
                    data: newCheckoutResult[newStep]?.data,
                });
                break;
            default:
                break;
            }
        }
        setCurrentStep(newStep);
        setCheckoutResult(newCheckoutResult);
        setStartChecking(false);
    };

    const init = async () => {
        const numId = parseInt(serviceId || '-1');
        if (numId > 0) {
            setStepsLoading(true);
            const service = await getEntity('Service', numId)().send();
            const newSteps = getServiceTypeConfig(service);
            // console.log('steps', newSteps);
            setService(service);
            setSteps(newSteps);
            setStepsLoading(false);
            const mentor = await getEntity('Mentor', service.mentorId)().send();
            setMentor(mentor);
            setCheckoutResult(newSteps.map((s, i) => (
                { step: i, type: s.type, name: s.name }
            )));
            useResumesStore.setState((state) => {
                state.resumeSelected = undefined;
                state.initEntity.resumeId = undefined;
                state.initEntity.resume = undefined;
            });
            useCommentsStore.setState((state) => {
                state.comment = '';
                state.initEntity.comment = '';
            });
            useTimeslotPickerStore.setState((state) => {
                state.timeslotPicked = undefined;
            });
        }
    };

    const calculateFrom = (step, newCheckoutResult) => {
        console.log(newCheckoutResult);
        for (let i = step - 1; i >= 0; i--) {
            if (newCheckoutResult[i].type === 'meeting') {
                const { duration } = steps[i];
                // console.log('checkoutResult[i].data.start', newCheckoutResult[i].data.start, duration);
                return moment(newCheckoutResult[i].data.start).add(1, 'd').toISOString();
            }
        }
        return moment().add(36, 'h').toISOString();
    };

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    useEffect(() => {
        init();
    }, [serviceId]);

    return (
        <Row>
            <Col sm={24} md={6}>
                <Space vertical align='start' className='w-100'>
                    <Title heading={2} style={{ fontSize: '23px', fontWeight: 'bold'}}>Checkout<br /> {service?.serviceType?.name}</Title>
                    <MentorCard {...mentorToMentorCardData(mentor, false)} />
                    <Card className='w-100' shadows='always'>
                        <Space vertical align='start' className='w-100'>
                            <Meta
                                title='About'
                            />
                            <Paragraph
                                ellipsis={{ rows: 3, expandable: true, collapsible: true }}
                                style={{ width: '100%', whiteSpace: 'pre-line' }}
                            >
                                {service?.description}
                            </Paragraph>
                        </Space>
                    </Card>
                    <Card className='w-100' shadows='always'>
                        <Space vertical align='start' className='w-100'>
                            <Meta
                                title='Price'
                            />
                            {servicePriceDisplay(service, resumeSelected?.wordCount, true)}
                        </Space>
                    </Card>
                </Space>
            </Col>
            <Col sm={0} md={2} />
            <Col sm={24} md={16}>
                <Skeleton
                    placeholder={placeholder}
                    loading={stepsLoading}
                    className='w-100'
                >
                    <Space vertical align='start' className='w-100'>
                        <Steps
                            // type='basic'
                            className='w-100'
                            current={currentStep}
                            // onChange={i => console.log(i)}
                        >
                            {steps?.map(ms => (
                                <Steps.Step title={ms.name} key={`step-${ms.name}`} />
                            ))}
                            <Steps.Step title='Comment' key='step-comment' />
                            {service && service.price > 0 && (
                                <Steps.Step title='Payment' key='step-payment' />
                            )}
                        </Steps>
                        <Space vertical align='start' className='w-100'>
                            {currentStep === steps.length && (
                                <Space vertical align='start' className='w-100'>
                                    <Comments
                                        required
                                        startChecking={startChecking}
                                    />
                                </Space>
                            )}
                            {currentStep === steps.length + 1 && (
                                <Space vertical align='start' className='w-100'>
                                    <Title heading={3}>
                                        Payment
                                    </Title>
                                    <Banner
                                        type='warning'
                                        className='w-100'
                                        description={`${time} Left to Complete Payment`}
                                        closeIcon={null}
                                    />
                                    <Payment paymentSessionId={paymentSessionId} />
                                </Space>
                            )}
                            {currentStep < steps.length &&
                                steps[currentStep].type === 'resume' && (
                                <Space vertical align='start' className='w-100'>
                                    <Resumes
                                        required={steps[currentStep].required}
                                        minWordCount={steps[currentStep].minWordCount || 0}
                                        startChecking={startChecking}
                                    />
                                </Space>
                            )}
                            {currentStep < steps.length &&
                                steps[currentStep].type === 'meeting' && (
                                <Space vertical align='start' className='w-100'>
                                    <Title heading={4}>
                                    Select a start time for your meeting ({steps[currentStep].duration} mins):
                                    </Title>
                                    <TimeslotPicker
                                        mentorId={mentor?.id}
                                        serviceId={serviceId}
                                        duration={steps[currentStep].duration}
                                        initTimeslot={timeslotInit}
                                        from={from}
                                        startChecking={startChecking}
                                    />
                                </Space>
                            )}
                        </Space>
                        <br />
                        <Space
                            vertical
                            align={currentStep < steps.length &&
                                steps[currentStep].type === 'meeting' ? 'end' : 'start'}
                            className='w-100'
                        >
                            <Space align='center'>
                                {currentStep > 0 && currentStep <= steps.length && (
                                    <Button
                                        theme='solid'
                                        type='primary'
                                        onClick={() => nextOrBack(-1)}
                                        disabled={creatingOrder}
                                    >
                                    Back
                                    </Button>
                                )}
                                {currentStep < steps.length && (
                                    <Button theme='solid' type='primary' onClick={() => nextOrBack(1)}>
                                    Next
                                    </Button>
                                )}
                                {currentStep === steps.length && (
                                    <Button
                                        theme='solid'
                                        type='primary'
                                        onClick={() => nextOrBack(1)}
                                        loading={creatingOrder}
                                    >
                                        {service && service.price > 0 ? 'Ready for Payment' : 'Place Order'}
                                    </Button>
                                )}
                            </Space>
                        </Space>
                    </Space>
                </Skeleton>
            </Col>
        </Row>

    );
};

export default Checkout;