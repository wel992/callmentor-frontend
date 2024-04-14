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
    {
        key: 'yearOfEmployment',
        type: 'inputnumber',
        fieldName: 'How many years of experience do you have?',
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
        type: 'autocomplete',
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
        fieldName: 'Start Date',
        required: true,
    },
    {
        key: 'proofOfEmploymentTypeId',
        type: 'select',
        subType: 'ProofOfEmploymentType',
        fieldName: 'Please select one of the options below to confirm your employment status',
        required: true,
    },
    {
        key: 'jobOfferId',
        type: 'select',
        subType: 'File',
        fieldName: 'Proof of Employment',
        required: true,
    },
];

export const mentorPhotoFormMetadata = [
    {
        key: 'avatarId',
        type: 'select',
        subType: 'File',
        fieldName: 'Profile Photo',
        accept: '.png,.jpeg,.jpg',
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
        title: 'Privacy and Policy',
        metadata: mentorPolicyFormMetadata,
    },
];

