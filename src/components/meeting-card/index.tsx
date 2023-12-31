import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { Card, Space, Tag, Typography } from '@douyinfe/semi-ui';

const MeetingCard = ({ meeting, showServiceDetails = false }) => {
    const statusColor = {
        default: '',
        Upcoming: 'blue',
        Completed: 'green',
        Cancelled: 'yellow',
    };
    const { Meta } = Card;
    const { Title, Text, Paragraph } = Typography;
    return (
        <Card
            className='w-100'
            title={
                <Meta
                    title={meeting?.service?.serviceType?.name}
                    description={`${isoStringToLocale(meeting?.timeslot?.start)} -
                                                                ${isoStringToLocale(meeting?.timeslot?.end)}`}
                />
            }
            headerExtraContent={
                <Space vertical align='end'>
                    <Text strong className='color-primary'>
                                  ${meeting?.service?.price}
                    </Text>
                    <Tag
                        color={statusColor[meeting?.meetingStatus?.name || 'default']}
                    >
                        {meeting?.meetingStatus?.name}
                    </Tag>
                </Space>
            }
            bodyStyle={showServiceDetails ? {} : { padding: '0' }}
        >
            {showServiceDetails ? meeting?.service?.description : ''}
        </Card>
    );
};

export default MeetingCard;