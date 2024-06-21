import { isoStringToLocale } from '@/utils/dateTimeHelper';

export const getEntityDisplayName = (entityType, entity) => {
    switch (entityType) {
    case 'Location':
        return entity.city;
    case 'User':
        return `${entity.firstName} ${entity.lastName}`;
    case 'Mentor':
        return `${entity.user?.firstName} ${entity.user?.lastName}`;
    case 'Service':
        return `${entity.serviceType?.name}`;
    case 'Meeting':
        return `${isoStringToLocale(entity.start)} - ${isoStringToLocale(entity.end)}`;
    default:
        return entity.name;
    }
};
