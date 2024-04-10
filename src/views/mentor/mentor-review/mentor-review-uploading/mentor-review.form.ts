export const mentorPersonalInfoFormMetadata = [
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
        key: 'locationId',
        type: 'select',
        subType: 'Location',
        fieldName: 'Location',
        required: true,
    },
    {
        key: 'linkedinUrl',
        type: 'input',
        subType: 'text',
        fieldName: 'Linkedin Url',
        required: true,
    },
];

export const mentorCompanyRelatedFormMetadata = [
    {
        key: 'field',
        type: 'multiselect',
        subType: 'Field',
        fieldName: 'Industry(s)',
        required: true,
    },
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
        key: 'hourlySalary',
        type: 'inputnumber',
        subType: '',
        fieldName: 'Hourly Salary (CAD)',
        precision: 2,
        min: 0,
        required: true,
    },
    {
        key: 'entryDate',
        type: 'datepicker',
        fieldName: 'Entry Date',
        required: true,
    },
    {
        key: 'jobOfferId',
        type: 'select',
        subType: 'File',
        fieldName: 'Job Offer',
        required: true,
    },
];

export const mentorPhotoFormMetadata = [
    {
        key: 'avatarId',
        type: 'select',
        subType: 'File',
        fieldName: 'Avatar',
        accept: '.png,.jpeg,.jpg',
        required: true,
    },
];

export const mentorWorkPermitFormMetadata = [
    {
        key: 'workPermitTypeId',
        type: 'select',
        subType: 'WorkPermitType',
        fieldName: 'Work Permit Type',
        required: true,
    },
    {
        key: 'workPermitId',
        type: 'select',
        subType: 'File',
        fieldName: 'Work Permit',
        required: true,
    },
];

export const mentorPolicyFormMetadata = [
    {
        key: 'agreePolicy',
        type: 'boolcheckbox',
        fieldName: 'I have read and agree the policy.',
        required: true,
    },
];

export const mentorReviewUploadingForms = [
    {
        title: 'Personal Info',
        metadata: mentorPersonalInfoFormMetadata,
    },
    {
        title: 'Company Related',
        metadata: mentorCompanyRelatedFormMetadata,
    },
    {
        title: 'Upload Photo',
        metadata: mentorPhotoFormMetadata,
    },
    {
        title: 'Upload Work Permit',
        metadata: mentorWorkPermitFormMetadata,
    },
    {
        title: 'Privacy and Policy',
        metadata: mentorPolicyFormMetadata,
    },
];

