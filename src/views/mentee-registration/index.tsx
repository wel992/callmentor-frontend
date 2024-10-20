import { useEffect } from 'react';
import RegistrationPanel from '@/components/registrationPanel';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';
import MenteeRegistrationUploading from '@/views/mentee-registration/mentee-registration-uploading';
import { menteeProfilingFormMetadata, menteeUploadingPhotoFormMetadata } from '@/views/mentee-registration/mentee-registration-uploading/mentee-registration.form';
import MenteeRegistrationDone from '@/views/mentee-registration/mentee-registration-done';

const MenteeRegistration = () => {
    useEffect(() => {
        useRegistrationPanelStore.setState((state) => {
            const steps = [
                {
                    id: 1,
                    name: 'Profiling',
                    content: <MenteeRegistrationUploading fieldConfigs={menteeProfilingFormMetadata} />,
                },
                {
                    id: 2,
                    name: 'Uploading Photo',
                    content: <MenteeRegistrationUploading fieldConfigs={menteeUploadingPhotoFormMetadata} />,
                },
                {
                    id: 3,
                    name: 'Done',
                    content: <MenteeRegistrationDone />,
                },
            ];
            state.steps = steps;
            state.subSteps = [];
            state.currentStep = 0;
        });
    }, []);

    return <RegistrationPanel title={'Be Mentee'} />;
};

export default MenteeRegistration;