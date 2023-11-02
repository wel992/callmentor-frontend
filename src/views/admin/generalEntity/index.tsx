import { FC } from 'react';
import FormBuilder from '@/components/formBuilder';

const AdminGeneralEntity: FC = () => {
    const fieldConfigs = [
        {
            key: 'email',
            type: 'input',
            subType: 'text',
            fieldName: 'Email',
            required: true,
        },
        {
            key: 'firstName',
            type: 'input',
            subType: 'text',
            fieldName: 'First Name',
            required: true,
        },
        {
            key: 'lastName',
            type: 'input',
            subType: 'text',
            fieldName: 'Last Name',
            required: true,
        },
    ];
    return <FormBuilder fieldConfigs={fieldConfigs} />;
};

export default AdminGeneralEntity;
