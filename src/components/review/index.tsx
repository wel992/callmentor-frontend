import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { Typography, Space, Banner, Card } from '@douyinfe/semi-ui';

const ReviewComponent = ({ review, response, responseAt }) => {
    const { Paragraph, Text } = Typography;
    return (
        <Space vertical align='start' className='w-100'>
            <Paragraph
                ellipsis={{
                    rows: 4,
                    expandable: true,
                    collapsible: true,
                    expandText: '\nShow more',
                    collapseText: '\nShow less',
                }}
                style={{
                    width: '100%',
                    whiteSpace: 'pre-line',
                }}
            >
                {review || 'No review yet'}
            </Paragraph>
            {response && (
                <Card className='w-100' style={{ paddingLeft: '2rem' }}>
                    <Space align='start' vertical className='w-100'>
                        <Space>
                            <Text strong>Mentor Response</Text>
                            <Text size='small' type='tertiary'>{isoStringToLocale(responseAt)}</Text>
                        </Space>
                        <Paragraph
                            ellipsis={{
                                rows: 4,
                                expandable: true,
                                collapsible: true,
                                expandText: '\nShow more',
                                collapseText: '\nShow less',
                            }}
                            style={{
                                width: '100%',
                                whiteSpace: 'pre-line',
                            }}
                        >
                            {response}
                        </Paragraph>
                    </Space>
                </Card>
            )}
        </Space>
    );
};

export default ReviewComponent;