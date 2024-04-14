import { FC, useEffect } from 'react';
import TableList from '@/components/tableList';
import { useParams, useNavigate } from 'react-router-dom';
import {
    getEntityMetadata,
    getEntityPage,
    deleteEntity,
} from '@/api/models/generalEntity';
import useGeneralEntityStore from '@/store/generalEntityStore';
import { Skeleton, Space, Typography, Toast } from '@douyinfe/semi-ui';

const AdminGeneralEntity: FC = () => {
    const { entityType } = useParams();

    const { Title } = Typography;

    const navigate = useNavigate();

    const pageSize = 5;

    useEffect(() => {
        useGeneralEntityStore.setState((state) => {
            state.loading = true;
        });
        getEntityMetadata(entityType as string)()
            .send()
            .then((entityMetadata) => {
                // console.log(entityMetadata);
                useGeneralEntityStore.setState((state) => {
                    state.entityMetadata = entityMetadata;
                    state.loading = false;
                    state.getPage = (page = 1, searchText = '') => {
                        return getEntityPage(entityType as string)({
                            page,
                            limit: pageSize,
                            search: searchText,
                        }).send();
                    };
                    state.create = () => {
                        navigate(`/admin/${entityType}/-1/`);
                    };
                    state.edit = (id: number) => {
                        navigate(`/admin/${entityType}/${id}/`);
                    };
                    state.delete = (id: number) => {
                        return deleteEntity(entityType as string, id)()
                            .send()
                            .then(() => {
                                Toast.success('Deleted Successfully!');
                                useGeneralEntityStore.setState((state) => {
                                    state.tableKey += 1;
                                });
                            });
                    };
                });
            });
    }, [entityType]);

    const generateFieldConfigs = (entityMetadata) => {
        if (!entityMetadata) {
            return [];
        }
        return entityMetadata.columnMetadata.filter(
            c =>
                !entityMetadata.entityConfig.reportableColumns ||
        entityMetadata.entityConfig.reportableColumns.includes(c.key),
        );
    };

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '30vh' }} />
        </div>
    );

    return (
        <Skeleton
            placeholder={placeholder}
            loading={useGeneralEntityStore(state => state.loading)}
            active
        >
            <Space vertical align='start' style={{ width: '100%' }}>
                <Title heading={1}>{entityType}</Title>
                <TableList
                    key={useGeneralEntityStore(state => state.tableKey)}
                    fieldConfigs={generateFieldConfigs(
                        useGeneralEntityStore(state => state.entityMetadata),
                    )}
                    pageSize={pageSize}
                    getPage={useGeneralEntityStore(state => state.getPage)}
                    createFunc={useGeneralEntityStore(state => state.create)}
                    editFunc={useGeneralEntityStore(state => state.edit)}
                    deleteFunc={useGeneralEntityStore(state => state.delete)}
                />
            </Space>
        </Skeleton>
    );
};

export default AdminGeneralEntity;
