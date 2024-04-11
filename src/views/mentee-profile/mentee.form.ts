const menteeFormMetadata = [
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
        accept: '.png,.jpeg,.jpg',
        required: true,
    },
    {
        key: 'schoolId',
        type: 'select',
        subType: 'School',
        fieldName: 'School',
        required: false,
    },
    {
        key: 'degreeId',
        type: 'select',
        subType: 'Degree',
        fieldName: 'Degree',
        required: false,
    },
    {
        key: 'major',
        type: 'multiselect',
        subType: 'Major',
        fieldName: 'Major(s)',
        required: true,
    },
    {
        key: 'graduateAt',
        type: 'datepicker',
        fieldName: 'Graduate At',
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

export default menteeFormMetadata;