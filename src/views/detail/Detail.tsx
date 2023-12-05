import { Layout, Image, Card, Button, Space, Tag, Tabs, TabPane, Radio, RadioGroup, Calendar } from '@douyinfe/semi-ui';
import { } from '@douyinfe/semi-ui/lib/es/skeleton/item';
import cn from 'classnames';
import { useMemo } from 'react';

import mentorCardStyle from '@/views/common/mentor-card/mentor-card.module.scss';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { IconMapPinStroked } from '@douyinfe/semi-icons';

const {
    locationPrompt,
    contentFlex,
    contentWrapper,
    // coverLayout,
    // coverWrapper,
    contentFlexText,
} = mentorCardStyle;

const Detail = () => {
    const { Header, Sider, Content } = Layout;

    const contentAreaHeaderElement = useMemo(() => (
        <div className={cn('headerWrapper')}>
            <Space spacing={15} align='baseline'>
                <Title heading={3}>{'name'}</Title>
                <Space spacing={1} className={cn(locationPrompt)} style={{ color: '#acacac' }}>
                    <IconMapPinStroked />
                    <Text size='small' style={{ color: '#acacac' }}>{'location'}</Text>
                </Space>
            </Space>
        </div>
    ), [ ]);

    const contentAreaContentElement = useMemo(() => (
        <div className={cn(contentWrapper)}>
            <Space vertical align='start' spacing={15}>
                <span className={cn(contentFlex)}>
                    <Text className={cn(contentFlexText)} strong ellipsis={{ rows: 2 }}>{'jobTitle'}</Text>
                </span>
                <span className={cn(contentFlex)}>
                    <Text className={cn(contentFlexText)} ellipsis={{ rows: 3 }}>{'introduction'}</Text>
                </span>
                <Space className={cn('tags')} wrap>
                    {[ 'aaa', 'bbb' ].map((tagStr, index) => <Tag key={`${tagStr}-${index}`}>{tagStr}</Tag>)}
                </Space>
                <Title heading={5} className={cn('price')}>{`CA $${'price'}`}</Title>
            </Space>
        </div>
    ), [ ]);

    return (
        <Layout style={{ maxWidth: 1080, margin: '0 auto' }}>
            <Header>
                <Layout>
                    <Sider style={{ background: 'var(--semi-color-fill-2)' }}>
                        <Image src='https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg' width={300} />
                    </Sider>
                    <Content>
                        <Card
                            headerLine={false}
                            header={contentAreaHeaderElement}
                            bordered={false}
                            bodyStyle={{ padding: 0 }}
                            headerStyle={{ padding: '10px 0' }}
                            style={{ padding: '5px 20px' }}
                        >
                            {contentAreaContentElement}
                        </Card>
                    </Content>
                </Layout>
            </Header>
            <Content style={{ paddingTop: 20 }}>
                <Tabs type='button'>
                    <TabPane tab='Detail Info' itemKey='1'>
                        <h3>Document</h3>
                        <p style={{ lineHeight: 1.8 }}>
                            Semi Design is a design system developed and maintained by IES Front-end Team and UED Team
                        </p>
                        <p style={{ lineHeight: 1.8 }}>
                            Semi Design create a consistent, good-looking, easy-to-use, and efficient user experience
                            with a user-centric, content-first, and human-friendly design system.
                        </p>
                        <ul>
                            <li>
                                <p>Content-first</p>
                            </li>
                            <li>
                                <p>Customized theming</p>
                            </li>
                            <li>
                                <p>Internationalized</p>
                            </li>
                            <li>
                                <p>Humanism</p>
                            </li>
                        </ul>
                    </TabPane>
                    <TabPane tab='Booking' itemKey='2'>
                        <Layout style={{ maxHeight: 350 }}>
                            <Sider style={{ padding: '30px 10px' }}>
                                <RadioGroup type='pureCard' defaultValue={1} direction='vertical' aria-label='RadioGroup demo' name='demo-radio-group-pureCard' style={{ width: 280 }}>
                                    <Radio value={1} extra='Radio description'>
                                        Radio Title
                                    </Radio>
                                    <Radio value={2} extra='Radio description'>
                                        Radio Title
                                    </Radio>
                                    <Radio value={3} extra='Radio description'>
                                        Radio Title
                                    </Radio>
                                </RadioGroup>
                            </Sider>
                            <Content>
                                <Calendar mode='month' />
                            </Content>
                        </Layout>
                    </TabPane>
                </Tabs>
            </Content>
        </Layout>
    );
};

export default Detail;