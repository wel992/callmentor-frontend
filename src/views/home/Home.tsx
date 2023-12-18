/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-negated-condition */
// import useHomeStore from '@/store/homeStore';
import { Input, Col, Row, DatePicker, Button, List } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { useEffect, type FC } from 'react';
import homeStyle from './home.module.scss';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import MentorCard, { MentorCardData } from '@/views/common/mentor-card/MentorCard';
import wretchInstance from '@/api/wretch-config';
import qs from 'query-string';

const {
    searchBarAndDatePicker,
    homeWrapper,
    industryTabs,
    industryTabsWrapper,
    industryText,
    mentorInfoCards,
    mentorInfoCardCol,
    cardsContainerPlaceHolder,
} = homeStyle;

const Home: FC = () => {
    // const loading = useHomeStore(state => state.loadings?.postDataLoading);
    const data: (MentorCardData & number)[] = [ 1, 2, 3, 4, 5, 5, 5, 5, 5, 5 ];

    useEffect(() => {
        wretchInstance
            .query(qs.stringify({
                searchStr: 'gs',
                dateRangeFrom: '222',
                dateRangeTo: '333',
            }))
            .url('/mentors/search')
            .get()
            .json()
            .then(res => console.log(res));
    }, []);

    return (
        <div className={cn(homeWrapper)}>
            <div className={cn(searchBarAndDatePicker)}>
                <Row gutter={8}>
                    <Col span={12}>
                        <Input defaultValue='hi' />
                    </Col>
                    <Col span={8}>
                        <DatePicker placeholder={[ 'Start', 'End' ]} type='dateRange' />
                    </Col>
                    <Col span={2}>
                        <Button theme='solid' size='default' type='primary'>Search</Button>
                    </Col>
                </Row>
            </div>
            <div className={cn(industryTabsWrapper)}>
                <div className={cn(industryTabs)}>
                    <List
                        layout='horizontal'
                        split={false}
                        dataSource={[ 'Psychology', 'E-commerce', 'Data Scientist', 'Data Technical Consultant', 'Frontend Engineer', 'Backend Engineer', 'Civil', 'Business', 'Filter' ]}
                        renderItem={(industryPrompt) => {
                            return (
                                <List.Item
                                    main={
                                        <Text strong className={cn(industryText)}>{industryPrompt}</Text>
                                    }
                                />
                            );
                        }}
                    />
                </div>
            </div>
            <div className={cn(mentorInfoCards)}>
                {/* 这里的List的className指的是column的className */}
                <List
                    grid={{
                        justify: 'center',
                        gutter: [ 12, 12 ],
                        xl: { span: 6 },
                        md: { span: 8 },
                        sm: { span: 12 },
                        xs: { span: 24 },
                        className: cn(mentorInfoCardCol),
                    }}
                    className='lululalala'
                    dataSource={data}
                    emptyContent={<div className={cn(cardsContainerPlaceHolder)} />}
                    renderItem={({ coverSrc }) => {
                        return (
                            <List.Item>
                                <MentorCard />
                            </List.Item>
                        );
                    }}
                />
            </div>
        </div>
    );
};



export default Home;
