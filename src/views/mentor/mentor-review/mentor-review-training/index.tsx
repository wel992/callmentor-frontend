import useMentorReviewStore, { updateMentorStatus } from '@/store/mentorReviewStore';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';
import { Button, Space, Steps, Typography } from '@douyinfe/semi-ui';
import { useEffect, useRef, useState } from 'react';
import YouTube from 'react-youtube';

const MentorReviewTraining = () => {
    const iframeRef = useRef(null);

    const { Text } = Typography;

    const [ currentStep, setCurrentStep ] = useState(0);
    const [ nextDisabled, setNextDisabled ] = useState(true);
    const { mentorReview, mentorStatuses } = useMentorReviewStore();
    const { statusChanging } = useRegistrationPanelStore();
    const [ isMobile, setIsMobile ] = useState(window.innerWidth <= 600);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 600);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    const next = () => {
        if (currentStep < steps.length - 1) {
            if (currentStep === steps.length - 2) {
                openQuiz();
            }
            setCurrentStep(currentStep + 1);
            setNextDisabled(true);
        } else if (currentStep === steps.length - 1) {
            updateMentorStatus(mentorReview?.mentorId, 'Adding Availability');
        }
    };

    const openQuiz = () => {
        const newWindow = window.open(`${import.meta.env.VITE_APP_BASE_API}/mentor-quiz/story.html`, '_blank');
        // Function to check if the window is closed
        const checkIfWindowClosed = () => {
            if (newWindow && newWindow.closed) {
                console.log('The new tab has been closed.');
                setNextDisabled(false);
                clearInterval(checkInterval); // Stop the interval
            }
        };
        // Check every 500ms if the window is closed
        const checkInterval = setInterval(checkIfWindowClosed, 500);
    };

    const videoOnEnd = () => {
        setNextDisabled(false);
    };

    const steps = [
        {
            name: 'Part1',
            description: 'Meeting Preparation and Requirements',
            content: (
                <div className='video-container'>
                    <YouTube videoId='gLMHulyvyx4' opts={{ width: undefined, height: undefined }} onEnd={videoOnEnd} />
                </div>
            ),
        },
        {
            name: 'Part2',
            description: 'Mentor Services Introducation',
            content: (
                <div className='video-container'>
                    <YouTube videoId='AI5cO5pty7c' opts={{ width: undefined, height: undefined }} onEnd={videoOnEnd} />
                </div>
            ),
        },
        {
            name: 'Part3',
            description: 'Mentor Tutorial part3 Cancellation Policy',
            content: (
                <div className='video-container'>
                    <YouTube videoId='avujh2YHyXQ' opts={{ width: undefined, height: undefined }} onEnd={videoOnEnd} />
                </div>
            ),
        },
        {
            name: 'Quiz',
            content: (
                <Space vertical align='center' className='w-100'>
                    <Text>If the window does not open, please click:</Text>
                    <Button
                        type='primary'
                        theme='solid'
                        onClick={openQuiz}
                    >
                        Open Quiz
                    </Button>
                </Space>
            ),
            // content: (
            //     <div className='video-container'>
            //         <iframe src={`${import.meta.env.VITE_APP_BASE_API}/mentor-quiz/story.html`} title='Quiz' className='quiz-container' ref={iframeRef} />
            //     </div>
            // ),
        },
    ];

    return (
        <Space vertical align='start' className='w-100' spacing={20}>
            <br />
            <Steps
                type='basic'
                className='w-100'
                current={currentStep}
                onChange={i => console.log(i)}
                direction={isMobile ? 'vertical' : 'horizontal'}
            >
                {steps.map((step, index) => (
                    <Steps.Step
                        title={step.name}
                        key={index}
                        description={step.description}
                        style={{
                            display: isMobile && steps[currentStep]?.name !== step.name ? 'none' : '',
                        }}
                    />
                ))}
            </Steps>
            <div className='content-container'>
                {steps[currentStep]?.content}
            </div>
            <Button
                theme='solid'
                type='primary'
                onClick={next}
                disabled={nextDisabled}
                loading={statusChanging}
                style={{ marginLeft: 'auto' }}
            >
               Next
            </Button>
        </Space>
    );
};

export default MentorReviewTraining;