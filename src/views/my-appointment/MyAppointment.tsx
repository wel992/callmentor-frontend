import { Calendar, Layout, Radio, RadioGroup, TabPane, Tabs } from '@douyinfe/semi-ui';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import cn from 'classnames';

import myAppointmentStyle from './my-appointment.module.scss';

const {
    myAppointmentTabs,
} = myAppointmentStyle;

const MyAppointment = () => {
    const { Header, Sider, Content } = Layout;
    return (
        <Layout style={{ maxWidth: 1440, padding: 40, margin: '0 auto' }}>
            <Header>
                <Title heading={2}>My Appointment</Title>
            </Header>
            <Content style={{ paddingTop: 20 }}>
                <Layout>
                    <Content>
                        <Tabs type='line' className={cn(myAppointmentTabs)}>
                            <TabPane tab='Upcoming' itemKey='1'>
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
                            <TabPane tab='Past' itemKey='2'>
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
                    <Sider style={{ marginLeft: 20 }}><Calendar mode='month' style={{ minWidth: 400 }} /></Sider>
                </Layout>
            </Content>
        </Layout>
    );
};

export default MyAppointment;