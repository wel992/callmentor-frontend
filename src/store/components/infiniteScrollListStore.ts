/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface infiniteScrollListStore {
    data: any[];
    total: number;
    currentPage: number;
    loading: boolean;
    initLoading: boolean;
}

const useInfiniteScrollListStore = create<infiniteScrollListStore>()(
    immer(
        devtools(set => ({
            data: [],
            total: 0,
            currentPage: 1,
            loading: false,
            initLoading: false,
        })),
    ),
);

export default useInfiniteScrollListStore;