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
        minuteStep: 30,
    },
    {
        key: 'end',
        type: 'timepicker',
        fieldName: 'End',
        required: true,
        minuteStep: 30,
    },
    {
        key: 'servicesAccepted',
        type: 'multiselect',
        subType: 'Service',
        fieldName: 'Services Accepted',
        required: false,
        extraFilter: {
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.isAvailable': '$eq:1',
        },
    },
];