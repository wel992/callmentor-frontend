export const googleDriveFileUploadFormData = [
    {
        key: 'files',
        type: 'multiselect',
        subType: 'File',
        fieldName: ' ',
        required: false,
    },
];

export const googleDriveFolderFormData = [
    {
        key: 'name',
        type: 'input',
        subType: 'text',
        fieldName: 'Folder Name',
        required: true,
    },
];