export const experienceFormMetadata = [
    {
        key: 'company',
        type: 'autocomplete',
        subType: 'Company',
        fieldName: 'Company',
        required: true,
    },
    {
        key: 'jobTitle',
        type: 'autocomplete',
        subType: 'JobTitle',
        fieldName: 'Job Title(s)',
        required: true,
    },
    {
        key: 'jobTypeId',
        type: 'select',
        subType: 'JobType',
        fieldName: 'Job Type',
        required: true,
    },
    {
        key: 'startDate',
        type: 'datepicker',
        fieldName: 'Start Date',
        required: true,
    },
    {
        key: 'endDate',
        type: 'datepicker',
        fieldName: 'End Date',
        required: false,
    },
];