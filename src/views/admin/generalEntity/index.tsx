import { FC, useEffect } from 'react';
import TableList from '@/components/tableList';
import { useParams } from 'react-router-dom';
import { getEntityMetadata, getEntityPage } from '@/api/modal/generalEntity';
import useGeneralEntityStore from '@/store/generalEntityStore';
import { Skeleton } from '@douyinfe/semi-ui';

const AdminGeneralEntity: FC = () => {
    const { entityType } = useParams();

    useEffect(() => {
        useGeneralEntityStore.setState((state) => {
            state.loading = true;
        });
        getEntityMetadata(entityType as string)()
            .send()
            .then((entityMetadata) => {
                useGeneralEntityStore.setState((state) => {
                    state.entityMetadata = entityMetadata;
                    state.loading = false;
                    state.getPage = (page = 1, searchText = '') => {
                        return getEntityPage(entityType as string)({
                            page,
                            limit: 10,
                            search: searchText,
                        }).send();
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
            <TableList
                fieldConfigs={generateFieldConfigs(
                    useGeneralEntityStore(state => state.entityMetadata),
                )}
                getPage={useGeneralEntityStore(state => state.getPage)}
            />
        </Skeleton>
    );
};

export default AdminGeneralEntity;
