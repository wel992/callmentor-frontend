import Resumes from '@/components/resumes';
import { Button, Space, Steps } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import useResumesStore from '@/store/components/resumesStore';
import { useParams } from 'react-router-dom';
import { getEntity } from '@/api/models/generalEntity';
import { Service } from '@/models/service';
import MentorTimeslot from '@/components/mentorTimeslot';

const Checkout = () => {
    const { serviceId } = useParams();
    const { resumeSelected } = useResumesStore();
    const [ steps, setSteps ] = useState([
        {
            id: 1,
            type: 'resume',
            name: 'Resume Upload',
        },
        {
            id: 2,
            type: 'meeting',
            name: 'Meeting 1',
        },
        {
            id: 3,
            type: 'meeting',
            name: 'Meeting 2',
        },
        {
            id: 4,
            name: 'Payment',
            type: 'payment',

        }]);
    const [ currentStep, setCurrentStep ] = useState(0);
    const [ service, setService ] = useState<Service | undefined>(undefined);

    const next = () => {
        setCurrentStep(currentStep + 1);
    };

    useEffect(() => {
        const numId = parseInt(serviceId || '-1');
        if (numId > 0) {
            getEntity('Service', numId)().send().then((result) => {
                setService(result);
            });
        }
    }, [serviceId]);

    return (
        <Space vertical align='start' className='w-100'>
            <Steps
                className='w-100'
                current={currentStep}
                onChange={i => console.log(i)}
            >
                {steps.map(ms => (
                    <Steps.Step title={ms.name} key={ms.id} />
                ))}
            </Steps>
            <Space vertical align='start' className='content-container'>
                {steps[currentStep].type === 'resume' && (
                    <Space vertical align='start' className='w-100'>
                        <Resumes />
                        <span>{resumeSelected?.wordCount}</span>
                    </Space>
                )}
                {steps[currentStep].type === 'meeting' && (
                    <MentorTimeslot
                        mentorId={service?.mentorId}
                        serviceId={service?.id}
                        editable={false}
                    />
                )}
                <Button theme='solid' type='primary' onClick={next}>
                    Next
                </Button>
            </Space>

        </Space>

    );
};

export default Checkout;