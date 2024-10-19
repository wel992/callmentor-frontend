export const availabilityFormMetadata = currentUser => [
    {
        key: 'daysOfWeek',
        type: 'checkbox',
        subType: 'DayofWeek',
        fieldName: 'Repeat on',
        direction: 'horizontal',
        required: true,
    },
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start Time',
        required: true,
        minuteStep: 30,
        disabled: false,
    },
    {
        key: 'end',
        type: 'timepicker',
        fieldName: 'End Time',
        required: true,
        minuteStep: 30,
        disabled: false,
    },
    {
        key: 'servicesAccepted',
        type: 'multiselect',
        subType: 'Service',
        fieldName: 'Choose the services you would like to provide:',
        required: true,
        extraFilter: {
            'filter.mentorId': `$eq:${currentUser?.mentorId}`,
            'filter.isAvailable': '$eq:1',
        },
    },
];