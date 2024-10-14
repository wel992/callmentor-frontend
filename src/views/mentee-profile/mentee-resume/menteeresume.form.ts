export const MenteeresumesFormMetadata = [
    {
        key: 'jobTitle',
        type: 'autocomplete',
        subType: 'JobTitle',
        fieldName: 'Job Title(s)',
        required: true,
    },
    {
        key: 'fileId',
        type: 'select',
        subType: 'File',
        fieldName: ' ',
        //accept: '.doc, .docx, .pdf',
        required: false,
        isPrivate: true,
    },
];