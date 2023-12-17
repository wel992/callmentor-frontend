/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-negated-condition */
// import useHomeStore from '@/store/homeStore';
import { Input, Col, Row, DatePicker, Button, List, AutoComplete } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { useEffect, type FC, ReactNode, useRef } from 'react';
import homeStyle from './home.module.scss';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import MentorCard from '@/views/common/mentor-card/MentorCard';
import useHomeStore, { initialization as fetchingDataInitialization, setDate } from '@/store/home-store';
import { IconSearch } from '@douyinfe/semi-icons';
import { setSearchInput } from '../../store/home-store';
// import { AutoCompleteItems } from '@douyinfe/semi-ui/lib/es/autoComplete';
import { createSearchParams, useNavigate } from 'react-router-dom';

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
    const { mentorCardsData, searchInput, searchAutoCompleteData, startDate, endDate } = useHomeStore();
    const navigate = useNavigate();
    useEffect(() => {
        fetchingDataInitialization();
    }, []);

    const handleJumpToSearchResult = (searchStr: string, startDate: number, endDate: number) => {
        navigate({ pathname: '/search-result', search: `${createSearchParams({ 'search-str': searchStr, 'start-date': `${startDate}`, 'end-date': `${endDate}` })}` });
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
                            autoFocus={undefined as unknown as boolean}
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
                                console.log('start', start);
                                console.log('end', end);
                            }}
                        />
                    </Col>
                    <Col span={2}>
                        <Button theme='solid' size='default' type='primary' onClick={() => handleJumpToSearchResult(searchInput, startDate, endDate)}>Search</Button>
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
                                <MentorCard {...mentorPost} />
                            </List.Item>
                        );
                    }}
                />
            </div>
        </div>
    );
};



export default Home;
