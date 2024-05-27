export const rescheduleMeetingFormData = orderId => [
    {
        key: 'meeting',
        type: 'radio',
        subType: 'Meeting',
        fieldName: 'Meeting that needs to be rescheduled',
        required: true,
        extraFilter: {
            'filter.orderId': `$eq:${orderId}`,
            'filter.start': `$gte:${new Date().toISOString()}`,
        },
    },
];