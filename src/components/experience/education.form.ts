export const educationFormMetadata = [
    {
        key: 'schoolId',
        type: 'select',
        subType: 'School',
        fieldName: 'School',
        required: true,
    },
    {
        key: 'degreeId',
        type: 'select',
        subType: 'Degree',
        fieldName: 'Degree',
        required: true,
    },
    {
        key: 'major',
        type: 'multiselect',
        subType: 'Major',
        fieldName: 'Major(s)',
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