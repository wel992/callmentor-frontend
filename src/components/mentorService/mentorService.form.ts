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
        key: 'files',
        type: 'multiselect',
        subType: 'File',
        fieldName: 'Files',
        required: false,
    },
    {
        key: 'isAvailable',
        type: 'boolcheckbox',
        fieldName: 'Is Available',
        required: true,
    },
];