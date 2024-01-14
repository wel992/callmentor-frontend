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
        key: 'date',
        type: 'datepicker',
        fieldName: 'Date',
        required: true,
    },
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start',
        required: true,
    },
    {
        key: 'end',
        type: 'timepicker',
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

export const meetingFormMetadata = [
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start',
        required: true,
    },
];