export const menteeProfilingFormMetadata = [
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

export const menteeUploadingPhotoFormMetadata = [
    {
        key: 'avatarId',
        type: 'select',
        subType: 'File',
        fieldName: 'Please upload your profile photo',
        accept: '.png,.jpeg,.jpg',
        required: false,
        extraText: 'A professional profile photo will make a positive impression on mentors.',
    },
];
