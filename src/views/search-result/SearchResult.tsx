/* eslint-disable @typescript-eslint/no-unused-vars */
import { Checkbox, CheckboxGroup, Layout, List, Slider } from '@douyinfe/semi-ui';
import cn from 'classnames';

import searchResultStyle from './search-result.module.scss';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import MentorCard, { MentorCardData } from '@/views/common/mentor-card/MentorCard';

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

const Detail = () => {
    const { Sider, Content } = Layout;
    const data: (MentorCardData & number)[] = [ 1, 2, 3, 4, 5, 6, 7, 8 ];
    return (
        <Layout style={{ maxWidth: 1440, margin: '0 auto', height: 'calc(100vh - 145px)' }}>
            <Sider style={{ flexShrink: 0, width: '320px', padding: '30px', marginRight: 10 }}>
                <div className={cn(filtersLayout)}>
                    <div className={cn(filters)}>
                        <div className={cn(filterServiceType, filterSpace)}>
                            <Title heading={6} className={cn('filterServiceTypeTitle')}>Service Type</Title>
                            <CheckboxGroup type='card' direction='vertical' aria-label='Service Type'>
                                <Checkbox value={'1'} checked className={filterServiceTypeCheckbox}>
                            Internal Referral
                                </Checkbox>
                                <Checkbox value={'2'} className={filterServiceTypeCheckbox}>
                            Mock Interview
                                </Checkbox>
                                <Checkbox value={'3'} className={filterServiceTypeCheckbox}>
                            Consulting
                                </Checkbox>
                            </CheckboxGroup>
                        </div>
                        <div className={cn(filterPrice, filterSpace)}>
                            <Title heading={6} className={cn('filterPriceTitle')}>Price</Title>
                            <Slider max={200} min={0} defaultValue={[ 0, 200 ]} range tooltipOnMark />
                        </div>
                        <div className={cn(filterLocation, filterSpace)}>
                            <Title heading={6} className={cn('filterLocationTitle')}>Location</Title>
                            <CheckboxGroup type='default' direction='vertical' aria-label='Location'>
                                <Checkbox value={'1'} checked>
                                Toronto
                                </Checkbox>
                                <Checkbox value={'2'} >
                                Vancouver
                                </Checkbox>
                                <Checkbox value={'3'}>
                                Calgary
                                </Checkbox>
                                <Checkbox value={'4'}>
                                Edmonton
                                </Checkbox>
                                <Checkbox value={'5'}>
                                Winnipeg
                                </Checkbox>
                            </CheckboxGroup>
                        </div>
                        <div className={cn(filterIndustries, filterSpace)}>
                            <Title heading={6} className={cn('filterIndustriesTitle')}>Industries</Title>
                            <CheckboxGroup type='default' direction='vertical' aria-label='Service Type'>
                                <Checkbox value={'1'} checked>
                                Psychology
                                </Checkbox>
                                <Checkbox value={'2'} >
                                Data Science
                                </Checkbox>
                                <Checkbox value={'3'}>
                                E-Commerce
                                </Checkbox>
                                <Checkbox value={'4'}>
                                Civil
                                </Checkbox>
                                <Checkbox value={'5'}>
                                Business
                                </Checkbox>
                                <Checkbox value={'6'}>
                                Financial
                                </Checkbox>
                                <Checkbox value={'7'}>
                                Web Engineer
                                </Checkbox>
                                <Checkbox value={'8'}>
                                Accounting
                                </Checkbox>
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
                        dataSource={data}
                        emptyContent={'Empty'}
                        renderItem={({ coverSrc }) => {
                            return (
                                <List.Item >
                                    <MentorCard />
                                </List.Item>
                            );
                        }}
                    />
                </div>
            </Content>
        </Layout>
    );
};

export default Detail;