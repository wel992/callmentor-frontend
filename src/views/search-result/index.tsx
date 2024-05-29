import { useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mentorSearch } from '@/api/models/mentor';
import InfiniteScrollList from '@/components/infiniteScrollList';
import useSearchResultStore from '@/store/searchResultStore';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import MentorCard from '@/components/mentor-card/MentorCard';
import SearchFilter from '@/components/searchFilter';
import { initParams, generateApiSearchParams } from '@/store/components/searchFilterStore';
import { Row, Col, Card } from '@douyinfe/semi-ui';
import { debounce } from 'lodash-es';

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
        debounceSearch(searchParams);
    }, [searchParams]);

    const renderItem = mentor => (
        <MentorCard {...mentorToMentorCardData(mentor)} />
    );

    return (
        <Row>
            <Col md={5}>
                {/* <Card className='w-100' shadows='always'>
                    <SearchFilter />
                </Card> */}
                <SearchFilter />
            </Col>
            <Col md={1} />
            <Col md={18}>
                <InfiniteScrollList
                    getPage={getPage}
                    renderItem={renderItem}
                    grid={{
                        gutter: [ 12, 12 ],
                        xl: { span: 8 },
                        md: { span: 12 },
                        sm: { span: 24 },
                    }}
                />
            </Col>
        </Row>

    );
};
export default SearchResult;