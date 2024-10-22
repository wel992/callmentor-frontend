import { orderStatusColor } from '@/store/orderStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { Tag } from '@douyinfe/semi-ui';

export const getEntityDisplayName = (entityType, entity) => {
    switch (entityType) {
    case 'Location':
        return entity?.city;
    case 'User':
        return `${entity?.firstName} ${entity?.lastName}`;
    case 'Mentor':
    case 'Mentee':
        return `${entity?.user?.firstName} ${entity?.user?.lastName}`;
    case 'Service':
        return `${entity?.serviceType?.name}`;
    case 'Meeting':
        return `${isoStringToLocale(entity?.start)} - ${isoStringToLocale(entity?.end)}`;
    case 'OrderStatus':
        return (
            <Tag color={orderStatusColor[entity?.name || 'default']}>
                {entity?.name}
            </Tag>
        );
    default:
        return entity?.name || entity?.userName || entity?.title;
    }
};
