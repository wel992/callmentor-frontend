import moment from 'moment';

export const rescheduleMeetingFormData = orderId => [
    {
        key: 'meeting',
        type: 'radio',
        subType: 'Meeting',
        fieldName: 'Meeting that needs to be rescheduled',
        required: true,
        extraFilter: {
            'filter.orderId': `$eq:${orderId}`,
            'filter.start': `$gte:${moment().add(12, 'h').toISOString()}`,
        },
    },
];