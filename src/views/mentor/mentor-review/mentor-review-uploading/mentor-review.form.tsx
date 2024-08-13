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
        key: 'description',
        type: 'textarea',
        fieldName: 'Overview',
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
        fieldName: 'LinkedIn URL',
        required: true,
    },
    {
        key: 'yearOfEmployment',
        type: 'inputnumber',
        fieldName: 'How many years of experience do you have?',
        required: true,
    },
    {
        key: 'expertise',
        type: 'multiselect',
        subType: 'Expertise',
        fieldName: 'Expertises',
        required: true,
        max: 5,
        extraText: 'You can select up to five options.',
    },
    {
        key: 'language',
        type: 'multiselect',
        subType: 'Language',
        fieldName: 'Languages',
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
        max: 5,
        extraText: 'You can select up to five options.',
    },
    {
        key: 'company',
        type: 'autocomplete',
        subType: 'Company',
        fieldName: 'Company',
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
        fieldName: 'What hourly rate would you like to charge students?',
        precision: 0,
        min: 20,
        required: true,
        extraText: 'Minimum: $20.00/hour, your hourly wage will be used to estimate your service price.',
    },
    {
        key: 'entryDate',
        type: 'datepicker',
        fieldName: 'Start Date of Your Current Job',
        required: true,
    },
    {
        key: 'ifProvideReferral',
        type: 'boolcheckbox',
        fieldName: 'Would you provide an internal referral for outstanding mentees?',
        required: true,
    },
    // {
    //     key: 'proofOfEmploymentTypeId',
    //     type: 'select',
    //     subType: 'ProofOfEmploymentType',
    //     fieldName: 'Please select one of the options below to verify your employment status',
    //     required: true,
    // },
    // {
    //     key: 'jobOfferId',
    //     type: 'select',
    //     subType: 'File',
    //     fieldName: 'Proof of Employment (Accept .pdf, .doc, .docx, max size 5MB)',
    //     required: true,
    //     extraText: (
    //         <><div>
    //             *This document will only be used for platform eligibility verification.
    //         </div>
    //         <div>
    //             *The document must be an official issuance from your company or organization.
    //         </div></>),
    //     accept: '.pdf,.doc,.docx',
    //     maxSize: 5120,
    // },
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

// export const mentorPolicyFormMetadata = [
//     {
//         key: 'agreePolicy',
//         type: 'boolcheckbox',
//         fieldName: 'I have read and agree the policy.',
//         required: true,
//     },
// ];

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
    // {
    //     title: 'Privacy and Policy',
    //     metadata: mentorPolicyFormMetadata,
    // },
];

