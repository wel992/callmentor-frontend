import { FC, useEffect } from 'react';
import FormBuilder from '@/components/formBuilder';
import { useParams, useNavigate } from 'react-router-dom';
import {
    getEntityMetadata,
    createEntity,
    updateEntity,
    deleteEntity,
    getEntity,
} from '@/api/models/generalEntity';
import useGeneralEntityDetailsStore from '@/store/generalEntityDetailsStore';
import { Skeleton, Space, Typography, Toast, Divider } from '@douyinfe/semi-ui';
import useCurrentUserStore from '@/store/currentUserStore';
import Permission from '@/components/permission';

const AdminUserRoleDetails: FC = () => {
    const entityType = 'UserRole';

    const { id } = useParams();

    const navigate = useNavigate();

    const currentUser = useCurrentUserStore(state => state.currentUser);

    const { Title } = Typography;

    useEffect(() => {
        console.log(currentUser);
    }, [currentUser]);

    useEffect(() => {
        useGeneralEntityDetailsStore.setState((state) => {
            state.loading = true;
        });

        const numId = parseInt(id || '-1');

        getEntityMetadata(entityType as string)()
            .send()
            .then((entityMetadata) => {
                useGeneralEntityDetailsStore.setState((state) => {
                    state.entityMetadata = entityMetadata;
                    state.loading = numId > 0;
                    state.handleSubmit = (values: any) => {
                        console.log(values);
                        useGeneralEntityDetailsStore.setState((state) => {
                            state.saving = true;
                        });
                        const request =
              values.id && values.id > 0
                  ? updateEntity(entityType as string)(values)
                  : createEntity(entityType as string)(values);
                        request.send().then(() => {
                            Toast.success('Saved Successfully!');
                            useGeneralEntityDetailsStore.setState((state) => {
                                state.saving = false;
                            });
                            navigate(`/admin/${entityType}/`);
                        });
                    };
                });

                if (numId > 0) {
                    getEntity(entityType as string, numId)()
                        .send()
                        .then((entity) => {
                            useGeneralEntityDetailsStore.setState((state) => {
                                state.loading = false;
                                state.initEntity = entity;
                            });
                        });
                }
            });
    }, [entityType]);

    const generateFieldConfigs = (entityMetadata) => {
        if (!entityMetadata) {
            return [];
        }
        return entityMetadata.columnMetadata.filter(
            c =>
                !entityMetadata.entityConfig.noneditableColumns ||
        !entityMetadata.entityConfig.noneditableColumns.includes(c.key),
        );
    };

    const placeholder = (
        <div>
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
        </div>
    );

    return (
        <div className='content-container'>
            <Skeleton
                placeholder={placeholder}
                loading={useGeneralEntityDetailsStore(state => state.loading)}
                active
            >
                <FormBuilder
                    fieldConfigs={generateFieldConfigs(
                        useGeneralEntityDetailsStore(state => state.entityMetadata),
                    )}
                    initEntity={useGeneralEntityDetailsStore(state => state.initEntity)}
                    handleSubmit={useGeneralEntityDetailsStore(
                        state => state.handleSubmit,
                    )}
                    saving={useGeneralEntityDetailsStore(state => state.saving)}
                />
                {id && parseInt(id, 10) > 0 ? (
                    <>
                        <Divider style={{ marginTop: '5%' }}>
                            <Title heading={3}>
            Permissions
                            </Title>
                        </Divider>
                        <Permission userRoleId={id} />
                    </>
                ) : undefined}
            </Skeleton>
        </div>
    );
};

export default AdminUserRoleDetails;
