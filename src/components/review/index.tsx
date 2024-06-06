import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { Typography, Space, Banner } from '@douyinfe/semi-ui';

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
                <Banner
                    fullMode={false}
                    style={{ paddingLeft: '2rem' }}
                    className='w-100'
                    type='info'
                    bordered
                    icon={null}
                    closeIcon={null}
                    title={
                        <Space>
                            <Text strong>Mentor Response</Text>
                            <Text size='small' type='tertiary'>{isoStringToLocale(responseAt)}</Text>
                        </Space>
                    }
                    description={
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
                    }
                />
            )}
        </Space>
    );
};

export default ReviewComponent;