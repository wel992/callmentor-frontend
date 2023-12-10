import { Calendar, Layout, Radio, RadioGroup, TabPane, Tabs } from '@douyinfe/semi-ui';
import Sider from '@douyinfe/semi-ui/lib/es/layout/Sider';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';


import myOrderStyle from './my-appointment.module.scss';
import cn from 'classnames';

const {
    myOrderTabs,
} = myOrderStyle;

const MyOrder = () => {
    const { Header, Content } = Layout;
    return (
        <Layout style={{ padding: 40, maxWidth: 1080, margin: '0 auto' }}>
            <Header>
                <Title heading={2}>My Order</Title>
            </Header>
            <Content>
                <Tabs type='line' className={cn(myOrderTabs)}>
                    <TabPane tab='Orders' itemKey='1'>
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
                    <TabPane tab='Canceled' itemKey='2'>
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

export default MyOrder;