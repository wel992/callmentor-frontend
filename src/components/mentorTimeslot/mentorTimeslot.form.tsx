import services from '@/views/docs/services';
import { IconInfoCircle } from '@douyinfe/semi-icons';
import { Space, Typography } from '@douyinfe/semi-ui';

const { Text } = Typography;

export const timeslotFormMetadata = (mentorId, ifNew, from) => (ifNew ? [
    {
        key: 'recurring',
        type: 'custom-select',
        fieldName: 'Repeat',
        required: true,
        options: [
            { label: 'No Repeat', value: 'no-repeat' },
            { label: 'Weekly', value: 'weekly' },
        ],
        disabled: from === 'review',
    },
    {
        key: 'repeatDays',
        type: 'custom-checkbox',
        fieldName: 'Repeat on',
        direction: 'horizontal',
        options: [
            { label: 'Sun', value: 0 },
            { label: 'Mon', value: 1 },
            { label: 'Tue', value: 2 },
            { label: 'Wed', value: 3 },
            { label: 'Thu', value: 4 },
            { label: 'Fri', value: 5 },
            { label: 'Sat', value: 6 },
        ],
        required: true,
        condition: currentValues => currentValues?.recurring === 'weekly',
    },
    {
        key: 'date',
        type: 'datepicker',
        fieldName: 'Date',
        required: true,
        disabled: false,
        condition: currentValues => !(currentValues?.recurring === 'weekly'),
    },
    {
        key: 'date',
        type: 'datepicker',
        fieldName: 'Start Date',
        required: true,
        disabled: false,
        condition: currentValues => currentValues?.recurring === 'weekly',
    },
    {
        key: 'endDate',
        type: 'datepicker',
        fieldName: 'End Date',
        required: true,
        disabled: false,
        condition: currentValues => currentValues?.recurring === 'weekly',
    },
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start',
        required: true,
        minuteStep: 30,
        disabled: false,
    },
    {
        key: 'end',
        type: 'timepicker',
        fieldName: 'End',
        required: true,
        minuteStep: 30,
        disabled: false,
    },
    {
        key: 'servicesAccepted',
        type: 'multiselect',
        subType: 'Service',
        fieldName: from === 'review' ? (<>
        Choose the services you would like to provide:<br />
            <Space align='center'>
                <IconInfoCircle />
                <Text size='small'>
                    You can add paid services after you connect your payout method.
                </Text>
            </Space>
        </>) : 'Choose the services you would like to provide:',
        required: true,
        extraFilter: {
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.isAvailable': '$eq:1',
        },
    },

] : [
    {
        key: 'date',
        type: 'datepicker',
        fieldName: 'Date',
        required: true,
        disabled: true,
    },
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start',
        required: true,
        minuteStep: 30,
        disabled: true,
    },
    {
        key: 'end',
        type: 'timepicker',
        fieldName: 'End',
        required: true,
        minuteStep: 30,
        disabled: true,
    },
    {
        key: 'servicesAccepted',
        type: 'multiselect',
        subType: 'Service',
        fieldName: from === 'review' ? (<>
            Choose the services you would like to provide:<br />
            <Space align='center'>
                <IconInfoCircle />
                <Text size='small'>
                        You can add paid services after you connect your payout method.
                </Text>
            </Space>
        </>) : 'Choose the services you would like to provide:',
        required: true,
        extraFilter: {
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.isAvailable': '$eq:1',
        },
    },
]);