export const getEntityDisplayName = (entityType, entity) => {
    switch (entityType) {
    case 'Location':
        return entity.city;
    case 'User':
        return `${entity.firstName} ${entity.lastName}`;
    case 'Service':
        return `${entity.serviceType?.name}`;
    default:
        return entity.name;
    }
};
