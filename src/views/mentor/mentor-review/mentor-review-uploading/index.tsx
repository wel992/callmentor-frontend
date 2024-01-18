import { Button, Col, Row, Steps, Toast, Space } from '@douyinfe/semi-ui';
import { mentorReviewUploadingForms } from '@/views/mentor/mentor-review/mentor-review-uploading/mentor-review.form';
import { useState } from 'react';
import FormBuilder from '@/components/formBuilder';
import { saveMentor } from '@/api/models/mentor';
import { IconChevronLeft, IconChevronRight } from '@douyinfe/semi-icons';


const MentorReviewUploading = ({ useMentorReviewStore }) => {
    const steps = [ 'Personal Info', 'Company Related', 'Upload Photo', 'Upload Work Permit', 'Privacy and Policy' ];
    const [ currentStep, setCurrentStep ] = useState(0);
    const [ saving, setSaving ] = useState(false);
    const mentor = useMentorReviewStore(state => state.mentor);
    const mentorStatuses = useMentorReviewStore(state => state.mentorStatuses);

    const handleSubmit = (values, message = 'Saved') => {
        console.log(values);
        setSaving(true);
        saveMentor(values).send().then((mentor) => {
            useMentorReviewStore.setState((state) => {
                state.mentor = mentor;
                state.currentStep = mentorStatuses.findIndex(s => s.id === mentor.mentorStatusId);
            });
            setSaving(false);
            Toast.success(message);
        });
    };

    const submitForReview = () => {
        const status = mentorStatuses.find(s => s.name === 'Reviewing');
        const values = { ...mentor, ...mentor?.user };
        values.mentorStatus = status;
        values.mentorStatusId = status.id;
        console.log(values);
        handleSubmit(values, 'Submitted for Review!');
    };

    return (
        <Row gutter={[ 12, 12 ]} className='w-100'>
            <Col xs={24} sm={6}>
                <Steps direction='vertical' current={currentStep} style={{ width: 300 }} onChange={i => setCurrentStep(i)}>
                    {steps.map(s => (
                        <Steps.Step title={s} />
                    ))}
                </Steps>
            </Col>
            <Col xs={24} sm={18}>
                <Space vertical align='start' className='w-100'>
                    {currentStep === steps.length - 1 ? (
                        <div>Policy</div>
                    ) : (
                        <FormBuilder
                            fieldConfigs={mentorReviewUploadingForms[currentStep]}
                            initEntity={mentor ? { ...mentor, ...mentor?.user } : undefined}
                            handleSubmit={handleSubmit}
                            saving={saving}
                        />
                    )}

                    <Space align='center'>
                        {currentStep === 0 ? undefined : (
                            <Button
                                theme='solid'
                                type='primary'
                                icon={<IconChevronLeft />}
                                onClick={() => setCurrentStep(currentStep - 1)}
                            />
                        ) }

                        {currentStep === steps.length - 1 ? undefined : (
                            <Button
                                theme='solid'
                                type='primary'
                                icon={<IconChevronRight />}
                                onClick={() => setCurrentStep(currentStep + 1)}
                            />
                        ) }
                    </Space>

                    {currentStep === steps.length - 1 ? (
                        <Button
                            theme='solid'
                            type='primary'
                            onClick={() => submitForReview()}
                        >
                            Submit for Review
                        </Button>
                    ) : undefined }
                </Space>
            </Col>
        </Row>
    );
};

export default MentorReviewUploading;