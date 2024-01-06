import { FC, ReactNode, useEffect } from 'react';
import useInfiniteScrollListStore from '@/store/components/infiniteScrollListStore';
import InfiniteScroll from 'react-infinite-scroller';
import { List, Spin } from '@douyinfe/semi-ui';
import { Grid } from '@douyinfe/semi-ui/lib/es/list/list-context';

interface IInfiniteScrollList {
  getPage: (page: number) => Promise<any>;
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
    const { loading, currentPage, total, data } = useInfiniteScrollListStore();

    const getPageWrapped = async (page = 1) => {
        useInfiniteScrollListStore.setState((state) => {
            state.loading = true;
            state.currentPage = page;
        });
        const result = await getPage(page);
        console.log(result);
        useInfiniteScrollListStore.setState((state) => {
            state.loading = false;
            state.total = result?.meta?.totalItems || 0;
            state.data = [ ...data, ...(result?.data || []) ];
        });
    };

    const fetchData = () => {
        getPageWrapped(currentPage + 1);
    };

    useEffect(() => {
        useInfiniteScrollListStore.setState((state) => {
            state.total = 0;
            state.data = [];
            state.currentPage = 1;
        });
        getPageWrapped(1);
    }, [getPage]);

    return (
        <InfiniteScroll
            initialLoad={false}
            pageStart={0}
            loadMore={fetchData}
            hasMore={!loading && data.length < total}
            useWindow={!scrollParentRef}
            getScrollParent={() => scrollParentRef}
            loader={<div className='loader' key={0}>Loading ...</div>}
        >
            <List
                grid={grid}
                dataSource={data}
                emptyContent={emptyContent}
                renderItem={item => (
                    <List.Item style={{ paddingLeft: 0, paddingRight: 0 }}>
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
    );
};

export default InfiniteScrollList;