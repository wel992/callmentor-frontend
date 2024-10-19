import { Toast, Typography } from '@douyinfe/semi-ui';
import { mentorReviewUploadingForms } from '@/views/mentor/mentor-review/mentor-review-uploading/mentor-review.form';
import { useEffect, useState } from 'react';
import FormBuilder from '@/components/formBuilder';
import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import useMentorReviewStore, { updateMentorStatus } from '@/store/mentorReviewStore';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';
import { set } from 'immer/dist/internal';


const MentorReviewUploading = () => {
    const { Text } = Typography;
    const [ saving, setSaving ] = useState(false);
    const [ initEntity, setInitEntity ] = useState({});
    const [ fieldConfigs, setFieldConfigs ] = useState<any[]>([]);
    const [ canSubmitForReview, setCansubmitForReview ] = useState(false);
    const { mentorReview } = useMentorReviewStore();
    const { statusChanging, currentSubStep } = useRegistrationPanelStore();

    useEffect(() => {
        useRegistrationPanelStore.setState((state) => {
            state.subSteps = mentorReviewUploadingForms;
        });
    }, []);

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


        setFieldConfigs(mentorReviewUploadingForms[currentSubStep].metadata);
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

        if (currentSubStep < mentorReviewUploadingForms.length - 1) {
            const newMentorReview = await getEntitySelf('MentorReview', -1)().send();
            useRegistrationPanelStore.setState((state) => {
                state.currentSubStep = currentSubStep + 1;
            });
            useMentorReviewStore.setState((state) => {
                state.mentorReview = newMentorReview;
            });
            Toast.success(message);
        } else {
            updateMentorStatus(mentorReview?.mentorId, 'Adding Availability');
        }

        setSaving(false);
    };

    const ifFilled = (metadata, entity) => {
        for (const field of metadata) {
            if (!entity[field.key] && (field.type !== 'boolcheckbox' || field.key === 'agreePolicy')) {
                return false;
            }
        }
        return true;
    };

    return (
        <FormBuilder
            fieldConfigs={fieldConfigs}
            initEntity={initEntity}
            handleSubmit={handleSubmit}
            saving={saving || statusChanging}
            saveButtonText='Continue'
            saveButtonAlign='right'
        />
    );
};

export default MentorReviewUploading;