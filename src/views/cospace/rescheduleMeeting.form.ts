export const rescheduleMeetingFormData = orderId => [
    {
        key: 'meeting',
        type: 'select',
        subType: 'Meeting',
        fieldName: 'Meeting to Reschedule',
        required: true,
        extraFilter: {
            'filter.orderId': `$eq:${orderId}`,
            'filter.start': `$gte:${new Date().toISOString()}`,
        },
    },
];