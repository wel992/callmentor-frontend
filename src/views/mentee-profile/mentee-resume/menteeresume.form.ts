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
        fieldName: 'Resume',
        accept: '.doc, .docx, .pdf',
        required: true,
        isPrivate: true,
    },
];