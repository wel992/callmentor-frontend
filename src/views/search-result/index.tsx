import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getEntityPage } from '@/api/models/generalEntity';
import moment from 'moment';
import InfiniteScrollList from '@/components/infiniteScrollList';
import useSearchResultStore from '@/store/searchResultStore';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import MentorCard from '@/components/mentor-card/MentorCard';
import { setDate } from '@/store/components/searchBarStore';

const SearchResult = () => {
    const [searchParams] = useSearchParams();
    const { getPage } = useSearchResultStore();
    useEffect(() => {
        const searchStr = searchParams.get('search-str');
        const startDate = searchParams.get('start-date');
        const endDate = searchParams.get('end-date');
        const momentStartDate = moment(startDate);
        const momentEndDate = moment(endDate);
        setDate(momentStartDate.toDate(), momentEndDate.toDate());
        const isoStartDate = momentStartDate.toISOString();
        const isoEndDate = momentEndDate.add(1, 'd').toISOString();
        console.log(isoStartDate, isoEndDate);
        useSearchResultStore.setState((state) => {
            state.getPage = (page = 1) => {
                return getEntityPage('Mentor')({
                    'page': page,
                    'limit': 5,
                    'search': searchStr,
                    'filter.timeslot.start': `$btw:${isoStartDate},${isoEndDate}`,
                    // 'filter.serviceForSearch.serviceTypeId': '$in:1',
                }).send();
            };
        });
    }, [searchParams]);

    const renderItem = mentor => (
        <MentorCard {...mentorToMentorCardData(mentor)} />
    );

    return (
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
    );
};
export default SearchResult;