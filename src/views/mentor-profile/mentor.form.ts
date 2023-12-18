const mentorFormMetadata = [
    {
        key: 'firstName',
        type: 'input',
        subType: 'text',
        fieldName: 'First Name',
        required: true,
    },
    {
        key: 'lastName',
        type: 'input',
        subType: 'text',
        fieldName: 'Last Name',
        required: true,
    },
    {
        key: 'avatarId',
        type: 'select',
        subType: 'File',
        fieldName: 'Avatar',
        required: false,
    },
    {
        key: 'jobTitleId',
        type: 'select',
        subType: 'JobTitle',
        fieldName: 'Job Title',
        required: false,
    },
    {
        key: 'fieldId',
        type: 'select',
        subType: 'Field',
        fieldName: 'Field',
        required: false,
    },
    {
        key: 'companyId',
        type: 'select',
        subType: 'Company',
        fieldName: 'Company',
        required: false,
    },
    {
        key: 'locationId',
        type: 'select',
        subType: 'Location',
        fieldName: 'Location',
        required: false,
    },
    {
        key: 'entryDate',
        type: 'input',
        subType: 'datetime-local',
        fieldName: 'Entry Date',
        required: false,
    },
    {
        key: 'linkedinUrl',
        type: 'input',
        subType: 'text',
        fieldName: 'Linkedin Url',
        required: false,
    },
];

export default mentorFormMetadata;