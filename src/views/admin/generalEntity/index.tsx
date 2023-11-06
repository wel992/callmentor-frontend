import { FC, useEffect } from 'react';
import FormBuilder from '@/components/formBuilder';
import { useRequest } from 'alova';
import { getEntityMetadata, createEntity } from '@/api/modal/generalEntity';

const AdminGeneralEntity: FC = () => {
    const {
        data: entityMetadata,
        loading,
        onSuccess,
    } = useRequest(getEntityMetadata('UserRole')());

    const { send: create } = useRequest(
        newEntity => createEntity('UserRole')(newEntity),
        { immediate: false },
    );

    useEffect(() => {
        onSuccess(({ data }) => {
            console.log(data);
        });
    }, []);

    const handleSubmit = (values: any) => {
        console.log(values);
        create(values).then((result) => {
            console.log(result);
        });
    };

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
                <FormBuilder
                    fieldConfigs={generateFieldConfigs(entityMetadata)}
                    handleSubmit={handleSubmit}
                />
            )}
        </div>
    );
};

export default AdminGeneralEntity;
