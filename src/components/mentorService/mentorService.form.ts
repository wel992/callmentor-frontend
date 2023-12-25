export const serviceFormMetadata = [
    {
        key: 'serviceTypeId',
        type: 'select',
        subType: 'ServiceType',
        fieldName: 'Service Type',
        required: true,
    },
    {
        key: 'description',
        type: 'textarea',
        subType: '',
        fieldName: 'Description',
        required: true,
    },
    {
        key: 'duration',
        type: 'input',
        subType: 'number',
        fieldName: 'Duration (mins)',
        required: true,
    },
    {
        key: 'price',
        type: 'input',
        subType: 'text',
        fieldName: 'Price (CAD)',
        required: true,
    },
];

export const timeslotFormMetadata = mentorId => [
    {
        key: 'start',
        type: 'input',
        subType: 'datetime-local',
        fieldName: 'Start',
        required: true,
    },
    {
        key: 'end',
        type: 'input',
        subType: 'datetime-local',
        fieldName: 'End',
        required: true,
    },
    {
        key: 'servicesAccepted',
        type: 'multiselect',
        subType: 'Service',
        fieldName: 'Services Accepted',
        required: false,
        extraFilter: {
            'filter.mentorId': `$eq:${mentorId}`,
        },
    },
];