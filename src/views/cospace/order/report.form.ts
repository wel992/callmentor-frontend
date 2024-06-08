export const reportFormData = [
    {
        key: 'comment',
        type: 'textarea',
        subType: '',
        fieldName: 'Comment',
        required: true,
    },
    {
        key: 'ifNeedRefund',
        type: 'custom-radio',
        fieldName: 'Would you like to initiate a refund request?',
        options: [
            {
                label: 'Yes, I am disappointed with the mentor\'s service.',
                value: true,
            },
            {
                label: 'No, I do not wish to request a refund at this time.',
                value: false,
            },
        ],
        required: true,
    },
];