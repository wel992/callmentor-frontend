/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-negated-condition */
import useHomeStore from '@/store/homeStore';
import { Input, Col, Row, DatePicker, Space, Card, Avatar, Button, List } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { type FC } from 'react';
import homeStyle from './home.module.scss';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';

const {
    searchBarAndDatePicker,
    homeWrapper,
    industryTabs,
    industryTabsWrapper,
    industryText,
    mentorInfoCards,
    cardsContainer,
    cardsContainerPlaceHolder,
} = homeStyle;

const Home: FC = () => {
    // const loading = useHomeStore(state => state.loadings?.postDataLoading);
    const data = [ 1, 2, 3, 4, 5, 5, 5, 5, 5, 5 ];
    // const data = [];
    // console.log(!!data);

    return (
        <div className={cn(homeWrapper)}>
            <div className={cn(searchBarAndDatePicker)}>
                <Row gutter={8}>
                    <Col span={16}><div className='col-content'>
                        <Input defaultValue='hi' />
                    </div>
                    </Col>
                    <Col span={8}>
                        <div className='col-content'>
                            <DatePicker placeholder={'Select Date'} />
                        </div>
                    </Col>
                </Row>
            </div>
            <div className={cn(industryTabsWrapper)}>
                <div className={cn(industryTabs)}>
                    <List
                        layout='horizontal'
                        dataSource={[ 'Psychology', 'E-commerce', 'Data Scientist', 'Data Technical Consultant', 'Frontend Engineer', 'Backend Engineer', 'Civil', 'Business', 'Filter' ]}
                        renderItem={(industryPrompt) => {
                            return (
                                <List.Item
                                    style={{ border: 'none' }}
                                    main={
                                        <Text size='small' strong className={cn(industryText)}>{industryPrompt}</Text>
                                    }
                                />
                            );
                        }}
                    />
                </div>
            </div>
            <div className={cn(mentorInfoCards)}>
                <List
                    grid={{
                        justify: 'center',
                        gutter: 8,
                        xl: { span: 6 },
                        md: { span: 8 },
                        sm: { span: 12 },
                        xs: { span: 24 },
                    }}
                >
                    {
                        data.length !== 0
                            ? [
                                ...data.map((__, index) => (
                                    <List.Item>
                                        <div className='col-content'>
                                            <Card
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
                                    </List.Item>
                                )),
                                <div className={cn(cardsContainerPlaceHolder)} />,
                            ]
                            : <Text type='tertiary'>Empty</Text>
                    }

                </List>
            </div>
        </div>
    );
};



export default Home;
