import { FC, useEffect } from 'react';
import FormBuilder from '@/components/formBuilder';
import { useRequest } from 'alova';
import {
    getEntityMetadata,
    createEntity,
    updateEntity,
    deleteEntity,
} from '@/api/modal/generalEntity';

const AdminGeneralEntityDetails: FC = () => {
    const {
        data: entityMetadata,
        loading,
        onSuccess,
    } = useRequest(getEntityMetadata('UserRole')());

    const { send: create, loading: createSaving } = useRequest(
        newEntity => createEntity('UserRole')(newEntity),
        { immediate: false },
    );

    const { send: update, loading: updateSaving } = useRequest(
        updatedEntity => updateEntity('UserRole')(updatedEntity),
        { immediate: false },
    );

    // const { send: de } = useRequest(
    //     (id: number) => deleteEntity('UserRole', id)(),
    //     { immediate: false },
    // );

    useEffect(() => {
        onSuccess(({ data }) => {
            console.log(data);
        });
    }, []);

    const handleSubmit = (values: any) => {
        console.log(values);
        if (values.id && values.id > 0) {
            update(values).then((result) => {
                console.log(result);
            });
        } else {
            create(values).then((result) => {
                console.log(result);
            });
        }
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
                    saving={createSaving || updateSaving}
                />
            )}
        </div>
    );
};

export default AdminGeneralEntityDetails;
