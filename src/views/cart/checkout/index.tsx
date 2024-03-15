import Resumes from '@/components/resumes';
import { Button, Col, Row, Space, Steps, Typography } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import useResumesStore from '@/store/components/resumesStore';
import { useParams } from 'react-router-dom';
import { getEntity } from '@/api/models/generalEntity';
import { Service } from '@/models/service';
import useMentorTimeslotStore from '@/store/components/mentorTimeslotStore';
import Payment from '@/components/payment';
import { calculateServicePrice } from '@/store/components/serviceStore';
import { Mentor } from '@/models/mentor';
import TimeslotPicker from '@/components/timeslotPicker';
import useTimeslotPickerStore from '@/store/components/timeslotPickerStore';


const Checkout = () => {
    const { Title, Text } = Typography;
    const { serviceId } = useParams();
    const { resumeSelected } = useResumesStore();
    const [ steps, setSteps ] = useState<any[]>([]);
    const [ currentStep, setCurrentStep ] = useState(0);
    const [ service, setService ] = useState<Service | undefined>(undefined);
    const [ mentor, setMentor ] = useState<Mentor | undefined>(undefined);
    const [ checkoutResult, setCheckoutResult ] = useState<any[]>([]);
    const [ paymentSessionId, setPaymentSessionId ] = useState<string | undefined>(undefined);
    const { timeslotPicked } = useTimeslotPickerStore();
    const [ timeslotInit, setTimeslotInit ] = useState<any>({ step: 0, data: undefined });

    const tempSteps = [
        // {
        //     id: 1,
        //     type: 'resume',
        //     name: 'Resume Upload',
        // },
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
            if ((!timeslotPicked) && offset > 0) {
                return;
            }
            newCheckoutResult[currentStep].data = timeslotPicked;
            break;
        default:
            break;
        }
        setCheckoutResult(newCheckoutResult);

        setCurrentStep(newStep);

        switch (steps[newStep].type) {
        case 'meeting':
            console.log('checkoutResult[newStep]?.data', checkoutResult[newStep]?.data);
            setTimeslotInit({
                step: newStep,
                data: checkoutResult[newStep]?.data,
            });
            break;
        default:
            break;
        }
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

    // useEffect(() => {
    //     if (timeslotSelected) {
    //         validate(meetingValues.start, steps[currentStep].duration);
    //     }
    // }, [timeslotSelected]);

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
                            Select a available timeslot for your meeting:
                        </Title>
                        <div className='content-container'>
                            <TimeslotPicker
                                mentorId={mentor?.id}
                                serviceId={serviceId}
                                duration={steps[currentStep].duration}
                                initTimeslot={timeslotInit}
                            />
                        </div>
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