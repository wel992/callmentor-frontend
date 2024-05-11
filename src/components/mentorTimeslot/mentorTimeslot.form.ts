export const timeslotFormMetadata = (mentorId, ifNew) => [
    {
        key: 'date',
        type: 'datepicker',
        fieldName: 'Date',
        required: true,
        disabled: !ifNew,
    },
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start',
        required: true,
        minuteStep: 30,
        disabled: !ifNew,
    },
    {
        key: 'end',
        type: 'timepicker',
        fieldName: 'End',
        required: true,
        minuteStep: 30,
        disabled: !ifNew,
    },
    {
        key: 'servicesAccepted',
        type: 'multiselect',
        subType: 'Service',
        fieldName: 'Choose the services you would like to provide:',
        required: false,
        extraFilter: {
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.isAvailable': '$eq:1',
        },
    },
];