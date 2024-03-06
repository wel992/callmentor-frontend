// create component for resumes
import React, { useEffect } from 'react';
import useResumesStore from '@/store/components/resumesStore';
import { resumesFormMetadata } from '@/components/resumes/resumes.form';
import FormBuilder from '@/components/formBuilder';
import { getEntitySelf } from '@/api/models/generalEntity';


const Resumes = () => {
    const { mentee } = useResumesStore();
    const handleChange = (values) => {
        console.log(values);
    };

    useEffect(() => {
        getEntitySelf('Mentee', -1)().send().then((m) => {
            useResumesStore.setState((state) => {
                state.mentee = m;
            });
        });
    }, []);

    return (
        <div className='content-container'>
            <FormBuilder
                fieldConfigs={resumesFormMetadata}
                initEntity={mentee}
                onChange={handleChange}
                saving={false}
            />
        </div>
    );
};

export default Resumes;