import { Layout, Image, Card, Space, Tag, Tabs, TabPane } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { useMemo } from 'react';

import mentorCardStyle from '@/views/common/mentor-card/mentor-card.module.scss';
import detailPageStyle from '@/views/detail/detail.module.scss';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { ServiceType, useDetailStore } from '@/store/detailStore';
import CallMentorWeekCalendar from '../common/call-mentor-week-calendar/CallMentorWeekCalendar';
import TabCard from '@/views/detail/parts/TabCard';

const {
    locationPrompt,
    contentFlex,
    contentWrapper,
    contentFlexText,
} = mentorCardStyle;

const { contentSectionTabList } = detailPageStyle;

const Detail = () => {
    const { name, location, jobTitle, introduction, tags, price, serviceTypes, detailInfo } = useDetailStore();

    const { Header, Sider, Content } = Layout;

    const detailInfoHeaderElement = useMemo(() => (
        <div className={cn('headerWrapper')}>
            <Space spacing={15} align='baseline'>
                <Title heading={3}>{name}</Title>
                <Space spacing={1} className={cn(locationPrompt)} style={{ color: '#acacac' }}>
                    <IconMapPinStroked />
                    <Text size='small' style={{ color: '#acacac' }}>{location}</Text>
                </Space>
            </Space>
        </div>
    ), [ name, location ]);

    const detailInfoContentElement = useMemo(() => (
        <div className={cn(contentWrapper)}>
            <Space vertical align='start' spacing={15}>
                <span className={cn(contentFlex)}>
                    <Text className={cn(contentFlexText)} strong ellipsis={{ rows: 2 }}>{jobTitle}</Text>
                </span>
                <span className={cn(contentFlex)}>
                    <Text className={cn(contentFlexText)} ellipsis={{ rows: 3 }}>{introduction}</Text>
                </span>
                <Space className={cn('tags')} wrap>
                    {tags.map((tagStr, index) => <Tag key={`${tagStr}-${index}`}>{tagStr}</Tag>)}
                </Space>
                <Title heading={5} className={cn('price')}>{`CA $${price}`}</Title>
            </Space>
        </div>
    ), [ jobTitle, introduction, tags?.length, price ]);

    return (
        <Layout style={{ maxWidth: 1080, margin: '0 auto' }}>

            {/* Brief Info About Mentor */}
            <Header>
                <Layout>
                    <Sider>
                        <Image src='https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg' width={300} />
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
                        <Tabs type='line' tabPosition='left' keepDOM={false}>
                            {
                                serviceTypes.map(
                                    (
                                        {
                                            title,
                                            description = '',
                                            duration,
                                            // services = [],
                                        }: Partial<ServiceType>,
                                        index,
                                    ) => {
                                        /**
                                         * TODO: Transfer "from" and "To" date to what calendars need
                                         */

                                        // services.map()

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
                                                <CallMentorWeekCalendar events={[{ key: `${title}-${index}`, eventPrompt: description, start: new Date() }]} />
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