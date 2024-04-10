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
        type: 'multiselect',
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
        fieldName: 'startDate',
        required: true,
    },
    {
        key: 'endDate',
        type: 'datepicker',
        fieldName: 'endDate',
        required: true,
    },
];