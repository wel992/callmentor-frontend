import { Col, Row, Image, Typography, Space, Tabs, TabPane, List, Calendar } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { isoStringToLocale } from '@/utils/dateTimeHelper';

const MentorProfile = () => {
    // https://www.zaih.com/falcon/mentors/2bgykn8tsvm?from=tag_list&from_category=%E4%BA%92%E8%81%94%E7%BD%91%2B&from_content=%E5%90%8E%E7%AB%AF%E5%BC%80%E5%8F%91&from_order=default
    const { Title, Text, Paragraph } = Typography;
    const mentor = useMentorProfileStore(state => state.mentor);
    const events = useMentorProfileStore(state => state.events);
    // console.log(events);
    return (
        <div className={'content-container'}>
            <Space vertical align='start' className={'w-100'}>
                <Row className={'w-100'}>
                    <Col xs={24} sm={24} md={8} lg={8} xl={8}>
                        <Image
                            width={200}
                            height={200}
                            src={mentor?.user?.avatar?.location}
                        />
                    </Col>
                    <Col xs={24} sm={24} md={16} lg={16} xl={16}>
                        <Space spacing={15} align='baseline' vertical>
                            <Title heading={3}>
                                {mentor?.user?.firstName} {mentor?.user?.lastName}</Title>
                            <Space spacing={1}>
                                <IconMapPinStroked color='tertiary' />
                                <Text size='small' type='tertiary'>{mentor?.location?.city}</Text>
                            </Space>
                            <Text>{mentor?.jobTitle?.name} at {mentor?.company?.name}</Text>
                        </Space>

                    </Col>
                </Row>
                <Tabs type='button' className={'w-100'} keepDOM={false}>
                    <TabPane tab='Info' itemKey='1'>
                        <Space spacing='loose' vertical align='start'>
                            <Space vertical align='start'>
                                <Text strong>Location</Text>
                                <Text>{mentor?.location?.city}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Field</Text>
                                <Text>{mentor?.field?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Company</Text>
                                <Text>{mentor?.company?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Job Title</Text>
                                <Text>{mentor?.jobTitle?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>From</Text>
                                <Text>{isoStringToLocale(mentor?.entryDate, false)}</Text>
                            </Space>
                        </Space>
                    </TabPane>
                    <TabPane tab='Service' itemKey='2' className={'w-100'}>
                        <Row className={'w-100'}>
                            <Col xs={24} sm={24} md={10} lg={10} xl={10}>
                                <List
                                    dataSource={mentor?.service}
                                    renderItem={item => (
                                        <List.Item>
                                            <Space vertical align='start'>
                                                <Title heading={4}>{item?.serviceType?.name}</Title>
                                                <Paragraph>{item?.description}</Paragraph>
                                                <div className='flex-left-right-container'>
                                                    <div className='flex-left-right-left-container' />
                                                    <div className='flex-left-right-right-container'>
                                                        <Text strong className='color-primary'>${item?.price?.toFixed(2)}</Text>
                                                    </div>
                                                </div>

                                            </Space>

                                        </List.Item>
                                    )}
                                />
                            </Col>
                            <Col xs={24} sm={24} md={14} lg={14} xl={14}>
                                <Calendar
                                    events={events}
                                    mode='week'
                                    displayValue={new Date()}
                                />
                            </Col>
                        </Row>
                    </TabPane>
                </Tabs>
            </Space>
        </div>
    );
};
export default MentorProfile;