import { useEffect, useState } from 'react';
import { Steps, Space, Skeleton, Card, Typography } from '@douyinfe/semi-ui';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';
import { IconTickCircle } from '@douyinfe/semi-icons';

const RegistrationPanel = ({ title, showSteps = true }) => {
    const { Title, Text } = Typography;
    const [ isMobile, setIsMobile ] = useState(window.innerWidth <= 600);
    const { steps, currentStep, subSteps, currentSubStep, loading } = useRegistrationPanelStore();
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
                <div className='registration-container'>
                    <Card
                        className='unclickable'
                        style={{
                            height: 'calc(100vh - 150px)',
                            marginTop: '20px',
                            borderRadius: '25px',
                            // border: '1px solid var(--semi-color-primary)',
                        }}
                        shadows='always'
                        bodyStyle={{ height: '100%' }}
                    >
                        <Skeleton placeholder={placeholder} loading={loading} className='w-100 h-100'>
                            <Space vertical={isMobile} align='start' className='w-100 h-100'>

                                {showSteps && (
                                    <Space vertical align='center' className={isMobile ? 'w-100' : ''}>
                                        <Title
                                            heading={1}
                                            style={{ color: 'var(--semi-color-primary)' }}
                                        >
                                            {title}
                                        </Title>
                                        <br />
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
                                                    status={step.status}
                                                />
                                            ))}

                                        </Steps>
                                    </Space>
                                )}

                                <div
                                    className='w-100 h-100'
                                    style={{ borderLeft: showSteps ? '1px solid var(--semi-color-border)' : '', paddingLeft: '1rem', overflowY: 'auto' }}
                                >
                                    <Space vertical align='start' className='w-100 h-100'>
                                        {subSteps && subSteps.length > 0 ? (
                                            <Steps
                                                className='w-100 registration-content-steps'
                                                current={currentSubStep}
                                                direction={isMobile ? 'vertical' : 'horizontal'}
                                            >
                                                {subSteps.map((s, index) => (

                                                    <Steps.Step
                                                        title={s.name}
                                                        key={index}
                                                        icon={<IconTickCircle size='extra-large' />}
                                                        style={{
                                                            display: isMobile && subSteps[currentSubStep]?.name !== s.name ? 'none' : 'flex',
                                                        }}
                                                    />
                                                ))}
                                            </Steps>
                                        ) : (
                                            <div style={{ width: '100%', height: '72px' }} />
                                        )}
                                        <div className='w-100 h-100' style={{ paddingLeft: '1rem', paddingRight: '1rem', paddingTop: '1rem' }}>
                                            {steps[currentStep]?.content}
                                        </div>
                                    </Space>
                                </div>
                            </Space>
                        </Skeleton>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default RegistrationPanel;