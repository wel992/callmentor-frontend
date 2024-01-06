import { setSearchInput, setDate, useSearchAndDateRangeStateStore } from '@/store/components/search-date-range-bar-store';
import { IconSearch } from '@douyinfe/semi-icons';
import { Row, Col, AutoComplete, DatePicker, Button } from '@douyinfe/semi-ui';
import { createSearchParams, useNavigate } from 'react-router-dom';
import moment from 'moment';

const SearchBar = () => {
    const navigate = useNavigate();

    const { searchInput, searchAutoCompleteData, startDate, endDate } = useSearchAndDateRangeStateStore();

    const handleJumpToSearchResult = () => {
        navigate({
            pathname: '/search-result',
            search: `${createSearchParams({
                'search-str': searchInput,
                'start-date': `${moment(startDate).format('YYYY-MM-DD')}`,
                'end-date': `${moment(endDate).format('YYYY-MM-DD')}`,
            })}`,
        });
    };

    return (
        <Row className='w-100'>
            <Col md={11}>
                <AutoComplete
                    value={searchInput}
                    showClear
                    onChange={(value => setSearchInput((value as string)))}
                    data={searchAutoCompleteData}
                    className='w-100'
                    placeholder='Mentor Name, Company, Industries, Locations'
                />
            </Col>
            <Col md={12}>
                <DatePicker
                    placeholder={[ 'Start', 'End' ]}
                    value={[ startDate, endDate ]}
                    type='dateRange'
                    className='w-100'
                    onChange={(dates) => {
                        const [ start, end ] = dates as Date[];
                        setDate(start, end);
                    }}
                />
            </Col>
            <Col md={1}>
                <Button theme='solid' size='default' type='primary' onClick={handleJumpToSearchResult} icon={<IconSearch />} />
            </Col>
        </Row>
    );
};

export default SearchBar;