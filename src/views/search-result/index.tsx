import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mentorSearch } from '@/api/models/mentor';
import InfiniteScrollList from '@/components/infiniteScrollList';
import useSearchResultStore from '@/store/searchResultStore';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import MentorCard from '@/components/mentor-card/MentorCard';
import SearchFilter from '@/components/searchFilter';
import { initParams, generateApiSearchParams, filterVisibleChange } from '@/store/components/searchFilterStore';
import { Row, Col, Card, Space, Button, SideSheet } from '@douyinfe/semi-ui';
import { debounce } from 'lodash-es';
import MentorCardV2 from '@/components/mentorCardV2';
import { IconFilter } from '@douyinfe/semi-icons';
import SearchBar from '@/components/searchBar';

const SearchResult = () => {
    const [searchParams] = useSearchParams();
    const { getPage } = useSearchResultStore();

    useEffect(() => {
        initParams(searchParams);
    }, []);

    const refreshSearch = (searchParams) => {
        const apiSearchParams = generateApiSearchParams(searchParams);
        useSearchResultStore.setState((state) => {
            state.getPage = (page = 1) => {
                return mentorSearch({
                    ...apiSearchParams,
                }).send();
            };
        });
    };
    const debounceSearch = useCallback(debounce(refreshSearch, 1000), []);


    useEffect(() => {
        // debounceSearch(searchParams);
        refreshSearch(searchParams);
    }, [searchParams]);

    // const renderItem = mentor => (
    //     <MentorCard {...mentorToMentorCardData(mentor)} />
    // );
    const renderItem = mentor => (
        <div className='w-100 flex-center'>
            <MentorCardV2 {...mentorToMentorCardData(mentor)} />
        </div>
    );

    return (
        <Space vertical align='start' className='w-100' spacing={50}>
            <br />
            <Space align='center' className='w-100'>
                <Button
                    size='default'
                    type='primary'
                    icon={<IconFilter />}
                    onClick={filterVisibleChange}
                    style={{ height: '56px' }}
                    className='no-bg-button'
                >
                    Filter
                </Button>
                <SearchBar />
            </Space>

            <SearchFilter />
            <InfiniteScrollList
                getPage={getPage}
                renderItem={renderItem}
                grid={{
                    gutter: [ 0, 24 ],
                    xxl: { span: 6 },
                    xl: { span: 8 },
                    lg: { span: 12 },
                    md: { span: 12 },
                    sm: { span: 24 },
                }}
            />
            {/* <Row>
                <Col md={5}>
                    <SearchFilter />
                </Col>
                <Col md={1} />
                <Col md={18}>
                    <InfiniteScrollList
                        getPage={getPage}
                        renderItem={renderItem}
                        grid={{
                            gutter: [ 12, 12 ],
                            xxl: { span: 8 },
                            md: { span: 12 },
                            sm: { span: 24 },
                        }}
                    />
                </Col>
            </Row> */}
        </Space>


    );
};
export default SearchResult;