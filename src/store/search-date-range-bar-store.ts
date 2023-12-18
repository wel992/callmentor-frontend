/* eslint-disable @typescript-eslint/no-unused-vars */
import { immer } from 'zustand/middleware/immer';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface SearchState {
    searchInput: string;
    searchAutoCompleteData: any[];
    startDate: number;
    endDate: number;
}

export const useSearchAndDateRangeStateStore = create<SearchState>()(
    immer(
        devtools(set => ({
            searchInput: '',
            searchAutoCompleteData: [],
            startDate: Date.now(),
            endDate: Date.now(),
        })),
    ),
);

export const setSearchInput = (searchStr: string) => {
    useSearchAndDateRangeStateStore.setState((state) => {
        state.searchInput = searchStr;
    });
    console.log(useSearchAndDateRangeStateStore.getState().searchInput);
};

export const setSearchAutoCompleteData = (data: number[]) => {
    useSearchAndDateRangeStateStore.setState((state) => {
        state.searchAutoCompleteData = [];
    });
};

export const setDate = (startDate: Date, endDate: Date) => {
    useSearchAndDateRangeStateStore.setState((state) => {
        state.startDate = startDate.getTime();
        state.endDate = endDate.getTime();
    });
};

