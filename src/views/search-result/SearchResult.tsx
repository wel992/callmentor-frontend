/* eslint-disable @typescript-eslint/no-unused-vars */
import { Checkbox, CheckboxGroup, Layout, List, Select } from '@douyinfe/semi-ui';
import cn from 'classnames';

import searchResultStyle from './search-result.module.scss';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import MentorCard from '@/views/common/mentor-card/MentorCard';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { initialization as fetchingDataInitialization, setFilterIdsState, useSearchResultPropsStore, useSearchResultStateStore } from '@/store/search-result-store';

const {
    filters,
    filterSpace,
    filterServiceType,
    filterServiceTypeCheckbox,
    filterPrice,
    filterLocation,
    filterIndustries,
    filtersLayout,
    detailContent,
    mentorInfoCardCol,
} = searchResultStyle;

const { Sider, Content } = Layout;

const SearchResult = () => {
    const { mentorCardsData, filters: filterProps } = useSearchResultPropsStore();

    const {
        serviceTypes: serviceTypesState,
        locations: locationsState,
        industries: industriesState,
        price,
    } = useSearchResultStateStore(state => state.filterIds);

    const [ minPriceState, maxPriceState ] = price;

    const [searchParams] = useSearchParams();
    useEffect(() => {
        const searchStr = searchParams.get('search-str');
        const startDate = searchParams.get('start-date');
        const endDate = searchParams.get('end-date');

        fetchingDataInitialization(searchStr ?? '', Number(startDate), Number(endDate));
    }, [searchParams]);

    return (
        <Layout style={{ maxWidth: 1440, margin: '0 auto', height: 'calc(100vh - 145px)' }}>
            <Sider style={{ flexShrink: 0, width: '320px', padding: '30px', marginRight: 10 }}>
                <div className={cn(filtersLayout)}>
                    <div className={cn(filters)}>
                        <div className={cn(filterServiceType, filterSpace)}>
                            <Title heading={6} className={cn('filterServiceTypeTitle')}>Service Type</Title>
                            <CheckboxGroup
                                type='card'
                                direction='vertical'
                                aria-label='Service Type'
                                value={serviceTypesState}
                                onChange={value => setFilterIdsState({ serviceTypes: value })}
                            >
                                {filterProps.serviceTypes.map((serviceType) => {
                                    const { id, name } = serviceType;
                                    return (
                                        <Checkbox key={`${name}-${id}`} value={id} className={filterServiceTypeCheckbox}>
                                            {name}
                                        </Checkbox>
                                    );
                                })}
                            </CheckboxGroup>
                        </div>
                        <div className={cn(filterPrice, filterSpace)}>
                            <Title heading={6} className={cn('filterPriceTitle')}>Price</Title>
                            <Select
                                defaultValue={''}
                                style={{ width: '100%' }}
                                value={price.length === 0 ? '' : `${minPriceState},${maxPriceState}`}
                                onChange={(value) => {
                                    typeof value === 'string' &&
                                        value !== ''
                                        ? setFilterIdsState({ price: value.trim().split(',').map(priceStr => parseInt(priceStr, 10)) })
                                        : setFilterIdsState({ price: [] });
                                }}
                            >
                                <Select.Option value=''>Any</Select.Option>
                                {filterProps.price.map(([ min, max ], index, arr) => {
                                    return index === arr.length - 1
                                        ? (
                                            <Select.Option key={index} value={`${min},${max}`}>
                                                {`$${min} and above`}
                                            </Select.Option>
                                        )
                                        : (
                                            <Select.Option key={index} value={`${min},${max}`}>
                                                {`$${min} to $${max}`}
                                            </Select.Option>
                                        );
                                })}
                            </Select>
                        </div>
                        <div className={cn(filterLocation, filterSpace)}>
                            <Title heading={6} className={cn('filterLocationTitle')}>Location</Title>
                            <CheckboxGroup
                                type='default'
                                direction='vertical'
                                aria-label='Location'
                                value={locationsState}
                                onChange={value => setFilterIdsState({ locations: value })}
                            >
                                {filterProps.locations.map(({ id, name }) => (
                                    <Checkbox key={`${name}-${id}`} value={id}>
                                        {name}
                                    </Checkbox>
                                ))}
                            </CheckboxGroup>
                        </div>
                        <div className={cn(filterIndustries, filterSpace)}>
                            <Title heading={6} className={cn('filterIndustriesTitle')}>Industries</Title>
                            <CheckboxGroup
                                type='default'
                                direction='vertical'
                                aria-label='Service Type'
                                value={industriesState}
                                onChange={value => setFilterIdsState({ industries: value })}
                            >
                                {filterProps.industries.map(({ id, name }) => (
                                    <Checkbox key={`${name}-${id}`} value={id}>
                                        {name}
                                    </Checkbox>
                                ))}
                            </CheckboxGroup>
                        </div>
                    </div>
                </div>
            </Sider>
            <Content style={{ padding: '30px' }}>
                <div className={cn(detailContent)}>
                    <Title heading={5} style={{ marginBottom: 15 }}>Search Result:</Title>
                    <List
                        grid={{
                            justify: 'center',
                            gutter: [ 12, 12 ],
                            xl: { span: 8 },
                            md: { span: 12 },
                            sm: { span: 24 },
                            className: cn(mentorInfoCardCol),
                        }}
                        className='lululalala'
                        dataSource={mentorCardsData}
                        emptyContent={'Empty'}
                        renderItem={(props) => {
                            return (
                                <List.Item >
                                    <MentorCard {...props} />
                                </List.Item>
                            );
                        }}
                    />
                </div>
            </Content>
        </Layout>
    );
};

export default SearchResult;