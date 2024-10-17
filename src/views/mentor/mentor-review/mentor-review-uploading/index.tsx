import { Button, Col, Row, Steps, Toast, Space, TabPane, Tabs, Avatar, Typography } from '@douyinfe/semi-ui';
import { mentorReviewUploadingForms } from '@/views/mentor/mentor-review/mentor-review-uploading/mentor-review.form';
import { useEffect, useState } from 'react';
import FormBuilder from '@/components/formBuilder';
import { IconCheckboxTick, IconChevronLeft, IconChevronRight, IconClose, IconFile, IconTickCircle } from '@douyinfe/semi-icons';
import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import useMentorReviewStore, { updateMentorStatus } from '@/store/mentorReviewStore';


const MentorReviewUploading = ({ adminView = false }) => {
    const { Text } = Typography;
    const [ saving, setSaving ] = useState(false);
    const [ initEntity, setInitEntity ] = useState({});
    const [ activeKey, setActiveKey ] = useState('0');
    const [ canSubmitForReview, setCansubmitForReview ] = useState(false);
    const { mentorReview, mentorStatuses, statusChanging } = useMentorReviewStore();
    const [ currentStep, setCurrentStep ] = useState(2);

    useEffect(() => {
        // console.log(mentorReview?.mentor);
        const entity = {
            mentorReviewId: mentorReview?.id,
            mentorId: mentorReview?.mentorId,
            userId: mentorReview?.mentor?.user?.id,
            firstName: mentorReview?.mentor?.user?.firstName,
            lastName: mentorReview?.mentor?.user?.lastName,
            description: mentorReview?.mentor?.description,
            locationId: mentorReview?.mentor?.locationId,
            linkedinUrl: mentorReview?.mentor?.linkedinUrl,
            yearOfEmployment: mentorReview?.yearOfEmployment,
            expertise: mentorReview?.mentor?.expertise,
            language: mentorReview?.mentor?.language,
            field: mentorReview?.mentor?.field,
            company: mentorReview?.mentor?.company,
            jobTypeId: mentorReview?.mentor?.jobTypeId,
            jobTitle: mentorReview?.mentor?.jobTitle,
            hourlySalary: mentorReview?.mentor?.hourlySalary,
            entryDate: mentorReview?.mentor?.entryDate,
            jobOfferId: mentorReview?.jobOfferId,
            jobOffer: mentorReview?.jobOffer,
            avatarId: mentorReview?.mentor?.user?.avatarId,
            avatar: mentorReview?.mentor?.user?.avatar,
            proofOfEmploymentTypeId: mentorReview?.proofOfEmploymentTypeId,
            agreePolicy: mentorReview?.agreePolicy,
            ifProvideReferral: mentorReview?.mentor?.ifProvideReferral,
        };

        setInitEntity(entity);

        let canReview = true;
        for (const form of mentorReviewUploadingForms) {
            canReview = canReview && ifFilled(form.metadata, entity);
        }
        setCansubmitForReview(canReview);
    }, [mentorReview]);

    const handleSubmit = (values, message = 'Saved') => {
        save(values, message);
    };

    const save = async (values, message) => {
        // console.log(values);
        setSaving(true);
        const userEntity = {
            id: values.userId,
            firstName: values.firstName,
            lastName: values.lastName,
            avatarId: values.avatarId,
        };

        const mentorEntity = {
            id: values.mentorId,
            jobTitle: values.jobTitle,
            // hourlySalary: values.hourlySalary,
            hourlySalary: 40,
            field: values.field,
            company: values.company,
            locationId: values.locationId,
            linkedinUrl: values.linkedinUrl,
            entryDate: values.entryDate,
            description: values.description,
            expertise: values.expertise,
            language: values.language,
            jobTypeId: values.jobTypeId,
            ifProvideReferral: values.ifProvideReferral,
        };

        const mentorReviewEntity = {
            id: values.mentorReviewId,
            jobOfferId: values.jobOfferId,
            proofOfEmploymentTypeId: values.proofOfEmploymentTypeId,
            agreePolicy: values.agreePolicy,
            yearOfEmployment: values.yearOfEmployment,
        };

        await updateEntitySelf('User')(userEntity).send();
        await updateEntitySelf('Mentor')(mentorEntity).send();
        await updateEntitySelf('MentorReview')(mentorReviewEntity).send();

        const newMentorReview = await getEntitySelf('MentorReview', -1)().send();

        useMentorReviewStore.setState((state) => {
            state.mentorReview = newMentorReview;
        });

        // const currentActiveTabIndex = parseInt(activeKey);
        // if (currentActiveTabIndex < mentorReviewUploadingForms.length - 1) {
        //     setActiveKey((currentActiveTabIndex + 1).toString());
        // }

        setSaving(false);

        if (currentStep < mentorReviewUploadingForms.length - 1) {
            setCurrentStep(currentStep + 1);
            Toast.success(message);
        } else {
            updateMentorStatus(mentorReview?.mentorId, 'Adding Availability', mentorStatuses);
        }
    };

    const submitForReview = async () => {
        updateMentorStatus(mentorReview?.mentorId, 'Adding Availability', mentorStatuses);
    };

    const ifFilled = (metadata, entity) => {
        for (const field of metadata) {
            if (!entity[field.key] && (field.type !== 'boolcheckbox' || field.key === 'agreePolicy')) {
                return false;
            }
        }
        return true;
    };

    /**
    return (
        <Tabs
            tabPosition='top'
            type='line'
            className='w-100'
            keepDOM={false}
            activeKey={activeKey}
            onChange={key => setActiveKey(key)}
        >
            {mentorReviewUploadingForms.map((s, index) => (
                <TabPane
                    tab={(
                        <Space align='center'>
                            {ifFilled(s.metadata, initEntity)
                                ? (<Avatar size='extra-extra-small' color='green'>
                                    <IconCheckboxTick />
                                </Avatar>)
                                : (<Avatar size='extra-extra-small' />)}
                            {s.title}
                        </Space>
                    )}
                    itemKey={index.toString()}
                    className='w-100'
                >
                    <Space vertical className='w-100' align='start'>
                        <FormBuilder
                            fieldConfigs={s.metadata}
                            initEntity={initEntity}
                            handleSubmit={handleSubmit}
                            saving={saving}
                            disabled={statusChanging}
                        />
                        {!adminView && (
                            <><Button
                                theme='solid'
                                type='primary'
                                onClick={() => submitForReview()}
                                loading={statusChanging}
                                disabled={!canSubmitForReview || saving}
                            >
                                Next Step
                            </Button><Text size='small'>
                                    By clicking " Next Step", you agree to our <Text link={{ href: import.meta.env.VITE_APP_PRIVACY_POLICY, target: '_blank' }} size='small'>Privacy Policy</Text> and <Text link={{ href: import.meta.env.VITE_APP_TERMS, target: '_blank' }} size='small'>Terms of Use</Text>.
                            </Text></>
                        )}

                    </Space>
                </TabPane>
            ))}

        </Tabs>
    );
    */

    return (
        <Space vertical className='w-100' align='start'>
            <Steps
                className='w-100 registration-content-steps'
                current={currentStep}
            >
                {mentorReviewUploadingForms.map((s, index) => (

                    <Steps.Step
                        title={s.title}
                        key={index}
                        icon={<IconTickCircle size='extra-large' />}
                    />
                ))}
            </Steps>
            <FormBuilder
                fieldConfigs={mentorReviewUploadingForms[currentStep].metadata}
                initEntity={initEntity}
                handleSubmit={handleSubmit}
                saving={saving || statusChanging}
                saveButtonText='Continue'
                saveButtonAlign='right'
            />
        </Space>
    );
};

export default MentorReviewUploading;