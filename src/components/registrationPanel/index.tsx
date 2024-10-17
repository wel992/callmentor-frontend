import { useEffect, useState } from 'react';
import { Steps, Space, Skeleton, Card, Typography } from '@douyinfe/semi-ui';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';

const RegistrationPanel = () => {
    const { Title, Text } = Typography;
    const [ isMobile, setIsMobile ] = useState(window.innerWidth <= 600);
    const { steps, currentStep, loading } = useRegistrationPanelStore();
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 600);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <div className='auth-container'>
            <div className='main-container'>
                <br />
                <Card style={{ minHeight: '100vh' }}>
                    <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
                        <Space vertical={isMobile} align='start' className='w-100'>
                            <Space vertical align='center' spacing='loose'>
                                <Title heading={1}>Be Mentor</Title>
                                <Steps
                                    className={`registration-steps ${isMobile ? 'w-100' : ''}`}
                                    current={currentStep}
                                    direction='vertical'
                                >
                                    {steps.map(step => (

                                        <Steps.Step
                                            title={step.name}
                                            key={step.id}
                                            style={{
                                                display: isMobile && steps[currentStep]?.name !== step.name ? 'none' : 'flex',
                                                border: '1px solid var(--semi-color-border)',
                                                marginBottom: '1rem',
                                            }}
                                        />
                                    ))}

                                </Steps>
                            </Space>
                            <div
                                className='w-100'
                                style={{ borderLeft: '1px solid var(--semi-color-border)', paddingLeft: '1rem', minHeight: '100vh' }}
                            >
                                <br />
                                <br />
                                {steps[currentStep]?.content}
                            </div>
                        </Space>
                    </Skeleton>
                </Card>
                <br />
            </div>
        </div>
    );
};

export default RegistrationPanel;