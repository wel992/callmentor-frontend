import useHomeStore from '@/store/homeStore';
import { Input, Col, Row, DatePicker, Space, Card, Avatar, Button } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { type FC } from 'react';
import homeStyle from './home.module.scss';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import Meta from '@douyinfe/semi-ui/lib/es/card/meta';

const { searchBarAndDatePicker, homeWrapper, industryTabs, industryText, mentorInfoCards } = homeStyle;

const Home: FC = () => {
    // const loading = useHomeStore(state => state.loadings?.postDataLoading);
    return (
        <div className={cn(homeWrapper)}>
            <div className={cn(searchBarAndDatePicker)}>
                <Row>
                    <Col span={16}><div className='col-content'>
                        <Input defaultValue='hi' />
                    </div>
                    </Col>
                    <Col span={8}>
                        <div className='col-content'>
                            <DatePicker />
                        </div>
                    </Col>
                </Row>
            </div>
            <div className={cn(industryTabs)}>
                <Space align='center' spacing={40}>
                    {[ 'Psychology', 'E-commerce', 'Data Scientist', 'Data Technical Consultant', 'Frontend Engineer', 'Backend Engineer', 'Civil', 'Business', 'Filter' ].map((industryPrompt: string) => {
                        return (
                            <Text size='small' strong className={cn(industryText)}>{industryPrompt}
                            </Text>
                        );
                    })}
                </Space>
            </div>
            <div className={cn(mentorInfoCards)}>
                {[ 1, 2, 3 ].map(() => (
                    <Row>
                        {[ 1, 2, 3, 4 ].map(() => (
                            <Col span={6}>
                                <div className='col-content'>
                                    <Card
                                        style={{ maxWidth: 270 }}
                                        cover={
                                            <img
                                                alt='example'
                                                src='https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg'
                                            />
                                        }
                                        footerLine
                                        footerStyle={{ display: 'flex', justifyContent: 'flex-end' }}
                                        footer={
                                            <Space>
                                                <Button theme='borderless' type='primary'>精选案例</Button>
                                                <Button theme='solid' type='primary'>开始使用</Button>
                                            </Space>
                                        }
                                    >
            Semi Design 是由互娱社区前端团队与 UED 团队共同设计开发并维护的设计系统。
                                    </Card>
                                </div>
                            </Col>
                        ))}
                    </Row>
                ))}
            </div>
        </div>
    );
};



export default Home;
