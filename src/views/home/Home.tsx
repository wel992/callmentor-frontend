/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-negated-condition */
import { Col, Row, DatePicker, Button, List, AutoComplete } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { useEffect, type FC } from 'react';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import MentorCard from '@/components/mentor-card/MentorCard';
import { useHomeStore, initialization as fetchingDataInitialization } from '@/store/home-store';
import { IconSearch } from '@douyinfe/semi-icons';
import { createSearchParams, useNavigate } from 'react-router-dom';
import { useSearchAndDateRangeStateStore, setDate, setSearchInput } from '@/store/search-date-range-bar-store';
import homeStyle from './home.module.scss';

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
    const navigate = useNavigate();

    // const { mentorCardsData } = useHomeStore();
    const mentorCardsData = [ 1, 2, 3, 4, 5 ];
    const { searchInput, searchAutoCompleteData, startDate, endDate } = useSearchAndDateRangeStateStore();

    useEffect(() => {
        fetchingDataInitialization();
    }, []);

    const handleJumpToSearchResult = () => {
        navigate({
            pathname: '/search-result',
            search: `${createSearchParams({ 'search-str': searchInput, 'start-date': `${startDate}`, 'end-date': `${endDate}` })}`,
        });
    };

    return (
        <div className={cn(homeWrapper)}>
            <div className={cn(searchBarAndDatePicker)}>
                <Row gutter={8}>
                    <Col span={12}>
                        <AutoComplete
                            value={searchInput}
                            prefix={<IconSearch />}
                            showClear
                            onChange={(value => setSearchInput((value as string)))}
                            data={searchAutoCompleteData}
                            style={{ width: '100%' }}
                            placeholder='Mentor Name, Company, Industries, Locations'
                        />
                    </Col>
                    <Col span={8}>
                        <DatePicker
                            placeholder={[ 'Start', 'End' ]}
                            value={[ new Date(startDate), new Date(endDate) ]}
                            type='dateRange'
                            onChange={(dates) => {
                                const [ start, end ] = dates as Date[];
                                setDate(start, end);
                            }}
                        />
                    </Col>
                    <Col span={2}>
                        <Button theme='solid' size='default' type='primary' onClick={handleJumpToSearchResult}>Search</Button>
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
                    dataSource={mentorCardsData}
                    emptyContent={<div className={cn(cardsContainerPlaceHolder)} />}
                    renderItem={(mentorPost) => {
                        return (
                            <List.Item>
                                {/* <MentorCard {...mentorPost} /> */}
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
