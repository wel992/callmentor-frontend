import { IconInfoCircle } from '@douyinfe/semi-icons';
import { Space, Typography } from '@douyinfe/semi-ui';

const { Text } = Typography;

export const availabilityFormMetadata = (mentorId, from) => [
    {
        key: 'daysOfWeek',
        type: 'checkbox',
        subType: 'DayofWeek',
        fieldName: 'Repeat on',
        direction: 'horizontal',
        required: true,
    },
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start Time',
        required: true,
        minuteStep: 30,
        disabled: false,
    },
    {
        key: 'end',
        type: 'timepicker',
        fieldName: 'End Time',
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
        // extraText: 'Note: You can add paid services after you connect your payout method.',
    },
];