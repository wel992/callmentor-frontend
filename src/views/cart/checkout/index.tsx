import Resumes from '@/components/resumes';
import { Button, Col, Row, Space, Steps, Typography } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import useResumesStore from '@/store/components/resumesStore';
import { useParams } from 'react-router-dom';
import { getEntity } from '@/api/models/generalEntity';
import { Service } from '@/models/service';
import MentorTimeslot from '@/components/mentorTimeslot';
import FormBuilder from '@/components/formBuilder';
import useMentorTimeslotStore from '@/store/components/mentorTimeslotStore';
import { meetingFormMetadata } from '@/views/cart/checkout/checkout.form';
import moment from 'moment';
import { isTimeBetween } from '@/utils/dateTimeHelper';
import Payment from '@/components/payment';
import { calculateServicePrice } from '@/store/components/serviceStore';
import { Mentor } from '@/models/mentor';

const Checkout = () => {
    const { Title, Text } = Typography;
    const { serviceId } = useParams();
    const { resumeSelected } = useResumesStore();
    const { timeslotSelected } = useMentorTimeslotStore();
    const [ steps, setSteps ] = useState<any[]>([]);
    const [ currentStep, setCurrentStep ] = useState(0);
    const [ service, setService ] = useState<Service | undefined>(undefined);
    const [ mentor, setMentor ] = useState<Mentor | undefined>(undefined);
    const [ checkoutResult, setCheckoutResult ] = useState<any[]>([]);
    const [ meetingInitEntity, setMmeetingInitEntity ] = useState<any>(undefined);
    const [ meetingError, setMeetingError ] = useState('');
    const [ meetingValues, setMeetingValues ] = useState<any>({});
    const [ paymentSessionId, setPaymentSessionId ] = useState<string | undefined>(undefined);

    const tempSteps = [
        {
            id: 1,
            type: 'resume',
            name: 'Resume Upload',
        },
        {
            id: 2,
            type: 'meeting',
            name: 'Meeting 1',
            duration: 60,
        },
        {
            id: 3,
            type: 'meeting',
            name: 'Meeting 2',
            duration: 120,
        },
    ];

    const nextOrBack = (offset) => {
        const newStep = currentStep + offset;

        if (newStep < 0 || newStep > steps.length) {
            return;
        }

        if (newStep === steps.length) {
            // payment
        }

        const newCheckoutResult = [...checkoutResult];
        switch (steps[currentStep].type) {
        case 'resume':
            if (!resumeSelected && offset > 0) {
                return;
            }
            newCheckoutResult[currentStep].data = resumeSelected;
            break;
        case 'meeting':
            if ((!timeslotSelected || meetingError) && offset > 0) {
                return;
            }
            newCheckoutResult[currentStep].data = {
                timeslot: timeslotSelected,
                start: meetingValues.start,
            };
            break;
        default:
            break;
        }
        setCheckoutResult(newCheckoutResult);

        setCurrentStep(newStep);

        switch (steps[newStep].type) {
        case 'meeting':
            useMentorTimeslotStore.setState((state) => {
                state.timeslotSelected = checkoutResult[newStep]?.data?.timeslot;
            });
            setMmeetingInitEntity({
                start: checkoutResult[newStep]?.data?.start,
            });
            meetingFormChange({
                start: checkoutResult[newStep]?.data?.start,
            });
            break;
        default:
            break;
        }
    };

    const validate = (start, duration) => {
        const ifValid = timeslotSelected && isTimeBetween(
            moment(timeslotSelected.start).format('HH:mm'),
            moment(timeslotSelected.end).subtract(duration, 'minutes').format('HH:mm'),
            moment(start).format('HH:mm'),
        );

        let errorMessage = '';
        if (!timeslotSelected) {
            errorMessage = 'Please select a timeslot';
        } else if (!ifValid) {
            errorMessage = `The meeting should be between (${moment(timeslotSelected.start).format('HH:mm')} - ${moment(timeslotSelected.end).format('HH:mm')})`;
        }
        setMeetingError(errorMessage);

        return ifValid;
    };

    const meetingFormChange = (values) => {
        setMeetingValues(values);
        validate(values.start, steps[currentStep].duration);
    };

    useEffect(() => {
        init();
    }, [serviceId]);

    const init = async () => {
        const numId = parseInt(serviceId || '-1');
        if (numId > 0) {
            const service = await getEntity('Service', numId)().send();
            setService(service);
            setSteps(tempSteps);
            const mentor = await getEntity('Mentor', service.mentorId)().send();
            setMentor(mentor);
            setCheckoutResult(tempSteps.map((s, i) => (
                { step: i, type: s.type }
            )));
        }
    };

    useEffect(() => {
        if (timeslotSelected) {
            validate(meetingValues.start, steps[currentStep].duration);
        }
    }, [timeslotSelected]);

    return (
        <Space vertical align='start' className='w-100'>
            <Steps
                className='w-100'
                current={currentStep}
                onChange={i => console.log(i)}
            >
                {steps?.map(ms => (
                    <Steps.Step title={ms.name} key={ms.id} />
                ))}
                <Steps.Step title='Payment' />
            </Steps>
            <Space vertical align='start' className='w-100'>
                {currentStep === steps.length && (
                    <Space vertical align='start' className='w-100'>
                        <Title heading={3}>
                            Payment
                        </Title>
                        <Payment paymentSessionId={paymentSessionId} />
                    </Space>
                )}
                {currentStep < steps.length &&
                steps[currentStep].type === 'resume' && (
                    <Space vertical align='start' className='w-100'>
                        <Title heading={3}>
                            Choose your existing resume or submit a new one:
                        </Title>
                        <Resumes selectable />
                        <span>{resumeSelected?.wordCount}</span>
                    </Space>
                )}
                {currentStep < steps.length &&
                steps[currentStep].type === 'meeting' && (
                    <Space vertical align='start' className='w-100'>
                        <Title heading={3}>
                            Select a available timeslot for your meeting and fill out the exact start time:
                        </Title>
                        <Row className={'w-100'}>
                            <Col
                                xs={24}
                                sm={24}
                                md={timeslotSelected ? 16 : 24}
                                lg={timeslotSelected ? 16 : 24}
                                xl={timeslotSelected ? 16 : 24}
                            >
                                <MentorTimeslot
                                    mentorId={service?.mentorId}
                                    serviceId={service?.id}
                                    editable={false}
                                />
                            </Col>
                            {timeslotSelected && (
                                <Col xs={24} sm={24} md={8} lg={8} xl={8}>
                                    <Space vertical align='start' className='w-100'>
                                        <FormBuilder
                                            fieldConfigs={meetingFormMetadata}
                                            initEntity={meetingInitEntity}
                                            onChange={meetingFormChange}
                                            saving={false}
                                        />
                                        <Text type='danger'>{meetingError}</Text>
                                    </Space>
                                </Col>
                            )}
                        </Row>
                    </Space>
                )}
            </Space>
            {service && mentor && (
                // eslint-disable-next-line max-len
                <Text>Total: {calculateServicePrice(service, mentor.hourlySalary, resumeSelected?.wordCount || 0)}</Text>
            )}
            <Space align='center'>
                {currentStep > 0 && (
                    <Button theme='solid' type='primary' onClick={() => nextOrBack(-1)}>
                        Back
                    </Button>
                )}
                {currentStep < steps.length - 1 && (
                    <Button theme='solid' type='primary' onClick={() => nextOrBack(1)}>
                    Next
                    </Button>
                )}
                {currentStep === steps.length - 1 && (
                    <Button theme='solid' type='primary' onClick={() => nextOrBack(1)}>
                    Ready for Payment
                    </Button>
                )}
            </Space>

        </Space>

    );
};

export default Checkout;