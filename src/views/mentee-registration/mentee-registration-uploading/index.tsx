import { Skeleton, Toast, Typography } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import FormBuilder from '@/components/formBuilder';
import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';


const MenteeRegistrationUploading = ({ fieldConfigs }) => {
    const { Text } = Typography;
    const [ saving, setSaving ] = useState(false);
    const [ loading, setLoading ] = useState(false);
    const [ initEntity, setInitEntity ] = useState({});
    const { statusChanging, currentStep } = useRegistrationPanelStore();

    const init = () => {
        setLoading(true);
        getEntitySelf('Mentee', -1)().send().then((menteeEntity) => {
            setInitEntity({
                menteeId: menteeEntity.id,
                userId: menteeEntity.user?.id,
                firstName: menteeEntity.user?.firstName,
                lastName: menteeEntity.user?.lastName,
                avatarId: menteeEntity.user?.avatarId,
                avatar: menteeEntity.user?.avatar,
                schoolId: menteeEntity.schoolId,
                degreeId: menteeEntity.degreeId,
                major: menteeEntity.major,
                graduateAt: menteeEntity.graduateAt,
                linkedinUrl: menteeEntity.linkedinUrl,
            });
        }).finally(() => {
            setLoading(false);
        });
    };

    const handleSubmit = async (values) => {
        // fill in empty values
        if (!values.graduateAt) {
            values.graduateAt = null;
        }
        if (!values.linkedinUrl) {
            values.linkedinUrl = null;
        }

        setSaving(true);

        const userEntity = {
            id: values.userId,
            firstName: values.firstName,
            lastName: values.lastName,
            avatarId: values.avatarId,
        };
        const menteeEntity = {
            id: values.menteeId,
            schoolId: values.schoolId,
            degreeId: values.degreeId,
            major: values.major,
            graduateAt: values.graduateAt,
            linkedinUrl: values.linkedinUrl,
            resumes: values.resumes,
        };

        await updateEntitySelf('User')(userEntity).send();
        await updateEntitySelf('Mentee')(menteeEntity).send();

        useRegistrationPanelStore.setState((state) => {
            state.currentStep = currentStep + 1;
        });

        setSaving(false);

        Toast.success('Saved!');
    };

    useEffect(() => {
        init();
    }, [fieldConfigs]);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100 h-100'>


            <FormBuilder
                fieldConfigs={fieldConfigs}
                initEntity={initEntity}
                handleSubmit={handleSubmit}
                saving={saving || statusChanging}
                saveButtonText='Continue'
                saveButtonAlign='right'
            />
        </Skeleton>
    );
};

export default MenteeRegistrationUploading;