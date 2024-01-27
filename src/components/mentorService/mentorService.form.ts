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
        type: 'inputnumber',
        subType: '',
        fieldName: 'Duration (mins)',
        required: true,
        min: 0,
        step: 5,
    },
    {
        key: 'price',
        type: 'input',
        subType: 'text',
        fieldName: 'Price (CAD)',
        required: true,
    },
    {
        key: 'files',
        type: 'multiselect',
        subType: 'File',
        fieldName: 'Files',
        required: false,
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
        minuteStep: 15,
    },
    {
        key: 'end',
        type: 'timepicker',
        fieldName: 'End',
        required: true,
        minuteStep: 15,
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