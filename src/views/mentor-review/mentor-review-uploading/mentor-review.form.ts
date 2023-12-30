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
        required: false,
    },
];

export const mentorCompanyRelatedFormMetadata = [
    {
        key: 'fieldId',
        type: 'select',
        subType: 'Field',
        fieldName: 'Field',
        required: true,
    },
    {
        key: 'companyId',
        type: 'select',
        subType: 'Company',
        fieldName: 'Company',
        required: true,
    },
    {
        key: 'jobTitleId',
        type: 'select',
        subType: 'JobTitle',
        fieldName: 'Job Title',
        required: true,
    },
    {
        key: 'entryDate',
        type: 'input',
        subType: 'datetime-local',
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

export const mentorReviewUploadingForms = [
    mentorPersonalInfoFormMetadata,
    mentorCompanyRelatedFormMetadata,
    mentorPhotoFormMetadata,
    mentorWorkPermitFormMetadata,
    [],
];

