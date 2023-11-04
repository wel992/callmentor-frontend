import { FC, useEffect } from 'react';
import FormBuilder from '@/components/formBuilder';
import { useRequest } from 'alova';
import { getEntityMetadata } from '@/api/modal/formBuilder';

const AdminGeneralEntity: FC = () => {
    // const fieldConfigs = [
    //     {
    //         key: 'email',
    //         type: 'input',
    //         subType: 'text',
    //         fieldName: 'Email',
    //         required: true,
    //     },
    //     {
    //         key: 'firstName',
    //         type: 'input',
    //         subType: 'text',
    //         fieldName: 'First Name',
    //         required: true,
    //     },
    //     {
    //         key: 'lastName',
    //         type: 'input',
    //         subType: 'text',
    //         fieldName: 'Last Name',
    //         required: true,
    //     },
    // ];

    const {
        data: entityMetadata,
        loading,
        onSuccess,
    } = useRequest(getEntityMetadata('User')());

    useEffect(() => {
        onSuccess(({ data }) => {
            console.log(data);
        });

    // initializeData();
    }, []);

    const generateFieldConfigs = (entityMetadata) => {
        return entityMetadata.columnMetadata.filter(
            c =>
                !entityMetadata.entityConfig.noneditableColumns ||
        !entityMetadata.entityConfig.noneditableColumns.includes(c.key),
        );
    };

    return (
        <div>
            {loading || (
                <FormBuilder fieldConfigs={generateFieldConfigs(entityMetadata)} />
            )}
        </div>
    );
};

export default AdminGeneralEntity;
