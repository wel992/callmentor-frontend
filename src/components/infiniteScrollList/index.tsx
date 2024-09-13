import { FC, ReactNode, useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroller';
import { List, Skeleton, Spin } from '@douyinfe/semi-ui';
import { Grid } from '@douyinfe/semi-ui/lib/es/list/list-context';

interface IInfiniteScrollList {
  getPage?: (page: number) => Promise<any>;
  renderItem: (item: any) => ReactNode;
  grid?: Grid;
  emptyContent?: string;
  scrollParentRef?: HTMLElement;
}

const InfiniteScrollList: FC<IInfiniteScrollList> = ({
    getPage,
    renderItem,
    grid,
    emptyContent = 'No Data',
    scrollParentRef = undefined,
}) => {
    const [ loading, setLoading ] = useState(false);
    const [ currentPage, setCurrentPage ] = useState(1);
    const [ total, setTotal ] = useState(0);
    const [ data, setData ] = useState([]);
    const [ initLoading, setInitLoading ] = useState(true);

    const getPageWrapped = async (page = 1) => {
        if (!getPage) {
            return;
        }
        setLoading(true);
        setCurrentPage(page);
        const result = await getPage(page);
        // console.log(result);
        setLoading(false);
        setInitLoading(false);
        setTotal(result?.meta?.totalItems || 0);
        setData(page === 1 ? (result?.data || []) : [ ...data, ...(result?.data || []) ]);
    };

    const fetchData = () => {
        getPageWrapped(currentPage + 1);
    };

    useEffect(() => {
        if (getPage) {
            setInitLoading(true);
            setData([]);
            getPageWrapped(1);
        }
    }, [getPage]);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <Skeleton placeholder={placeholder} loading={initLoading} className='w-100'>
            <InfiniteScroll
                initialLoad={false}
                pageStart={0}
                loadMore={fetchData}
                hasMore={!loading && data.length < total}
                useWindow={!scrollParentRef}
                getScrollParent={() => scrollParentRef}
                loader={<div className='loader' key={0}>Loading ...</div>}
                className='w-100'
            >
                <List
                    grid={grid}
                    className='w-100'
                    dataSource={data}
                    emptyContent={emptyContent}
                    renderItem={item => (
                        <List.Item
                            style={{ paddingLeft: 0, paddingRight: 0, height: '100%' }}
                        >
                            {renderItem(item)}
                        </List.Item>
                    )}
                />
                {loading && data.length < total && (
                    <div style={{ textAlign: 'center' }}>
                        <Spin />
                    </div>
                )}
            </InfiniteScroll>
        </Skeleton>
    );
};

export default InfiniteScrollList;