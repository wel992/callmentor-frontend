import { Layout, Image, Card, Space, Tag, Tabs, TabPane } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { useMemo } from 'react';

import detailPageStyle from '@/views/detail/detail.module.scss';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { useDetailStore } from '@/store/detailStore';
import CallMentorWeekCalendar from '../common/call-mentor-week-calendar/CallMentorWeekCalendar';
import TabCard from '@/views/detail/parts/TabCard';

const {
    contentSectionTabList,
    bookingTabList,
} = detailPageStyle;

const { Header, Sider, Content } = Layout;

/**
 * TODO: Select a Scroll Bar Comp for vertical tablist and content (Calendar) aside them
 */
const Detail = () => {
    const {
        imgSrc,
        name,
        location,
        jobTitle,
        introduction,
        tags,
        price,
        serviceTypes,
        detailInfo,
    } = useDetailStore();

    const detailInfoHeaderElement = useMemo(() => (
        <Space spacing={15} align='baseline'>
            <Title heading={3}>{name}</Title>
            <Space spacing={1} style={{ color: '#acacac' }}>
                <IconMapPinStroked />
                <Text size='small' style={{ color: '#acacac' }}>{location}</Text>
            </Space>
        </Space>
    ), [ name, location ]);

    const detailInfoContentElement = useMemo(() => (
        <Space vertical align='start' spacing={15}>
            <Text strong ellipsis={{ rows: 1 }}>{jobTitle}</Text>
            <Text ellipsis={{ rows: 2 }}>{introduction}</Text>
            <Space wrap>
                {tags.map((tagStr, index) => <Tag key={`${tagStr}-${index}`}>{tagStr}</Tag>)}
            </Space>
            <Title heading={5}>{`CA $${price}`}</Title>
        </Space>
    ), [ jobTitle, introduction, tags?.length, price ]);

    return (
        <Layout style={{ maxWidth: 1080, margin: '0 auto' }}>

            {/* Brief Info About Mentor */}
            <Header>
                <Layout>
                    <Sider>
                        <Image src={imgSrc} width={300} />
                    </Sider>
                    <Content>
                        <Card
                            headerLine={false}
                            header={detailInfoHeaderElement}
                            bordered={false}
                            bodyStyle={{ padding: 0 }}
                            headerStyle={{ padding: '10px 0' }}
                            style={{ padding: '5px 20px' }}
                        >
                            {detailInfoContentElement}
                        </Card>
                    </Content>
                </Layout>
            </Header>

            {/* Detail Info Section and Booking Section */}
            <Content style={{ paddingTop: 20 }}>
                <Tabs type='button' keepDOM={false} className={cn(contentSectionTabList)}>
                    <TabPane tab='Detail Info' itemKey='Detail Info'>
                        {detailInfo}
                    </TabPane>
                    <TabPane tab='Booking' itemKey='Booking'>
                        <Tabs
                            type='line'
                            tabPosition='left'
                            keepDOM={false}
                            contentStyle={{
                                width: 0,
                                flexGrow: 1,
                            }}
                            className={cn(bookingTabList)}
                        >
                            {
                                serviceTypes.map(
                                    (
                                        {
                                            title,
                                            description,
                                            duration,
                                            services = [],
                                        },
                                        index,
                                    ) => {
                                        const eventsArr = services.map(([ start, end ], index) => (
                                            {
                                                key: `${title}-duration-${index}`,
                                                eventPrompt: title ?? '',
                                                start: start ? new Date(start) : new Date(),
                                                end: end ? new Date(end) : new Date(),
                                            }
                                        ));

                                        return (
                                            <TabPane
                                                tab={
                                                    <TabCard
                                                        title={title}
                                                        duration={duration}
                                                        popOverDesc={description}
                                                    />
                                                }
                                                itemKey={`${title}-${index}`}
                                                key={`${title}-${index}`}
                                            >
                                                <CallMentorWeekCalendar events={eventsArr} />
                                            </TabPane>
                                        );
                                    },
                                )
                            }
                        </Tabs>
                    </TabPane>
                </Tabs>
            </Content>
        </Layout>
    );
};

export default Detail;