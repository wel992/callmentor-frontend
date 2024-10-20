import useSearchFilterStore, { setUrlSearchParams } from '@/store/components/searchFilterStore';
import { IconSearch } from '@douyinfe/semi-icons';
import { Row, Col, Button, Form } from '@douyinfe/semi-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import moment from 'moment';

const SearchBar = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const api = useRef<any>();

    const { searchBarParams } = useSearchFilterStore();

    const searchSubmit = (values) => {
        // console.log(values);
        const result = { ...searchBarParams };
        result.search = values.search || '';
        const [ start, end ] = values.dateRange as Date[];
        result.startDate = start;
        result.endDate = end;
        setUrlSearchParams(navigate, searchParams, result);
    };

    const onKeyDown = (event) => {
        if (event.keyCode === 13) {
            api.current.submitForm();
        }
    };

    useEffect(() => {
        api.current.setValues({
            search: searchBarParams.search,
            dateRange: [ searchBarParams.startDate, searchBarParams.endDate ],
        }, { isOverride: true });
    }, [searchBarParams]);

    return (
        <Form
            className='w-100'
            onSubmit={values => searchSubmit(values)}
            getFormApi={formApi => (api.current = formApi)}
        >
            <Row className='search-bar'>
                <Col xl={11} xxl={14}>
                    <Form.AutoComplete
                        field='search'
                        showClear
                        data={[]}
                        className='w-100'
                        noLabel
                        placeholder='Name, Company, Expertises...'
                        onKeyDown={onKeyDown}
                    />
                </Col>
                <Col xl={1} style={{ textAlign: 'right' }}>
                    <span className='search-bar-divider'>&nbsp;|</span>
                </Col>
                <Col xl={11} xxl={8}>
                    <Form.DatePicker
                        field='dateRange'
                        placeholder={[ 'Start', 'End' ]}
                        type='dateRange'
                        className='w-100'
                        format='MMM d'
                        rangeSeparator='|'
                        showClear={false}
                        noLabel
                        disabledDate={date => moment(date).isBefore(moment().add(36, 'h').startOf('day'))}
                        // endDateOffset={date => moment(date).add(7, 'd').toDate()}
                    />
                </Col>
                <Col xl={1} style={{ textAlign: 'right' }}>
                    <Button
                        htmlType='submit'
                        theme='solid'
                        size='default'
                        type='primary'
                        icon={<IconSearch />}
                    />
                </Col>
            </Row>
        </Form>

    );
};

export default SearchBar;