/* eslint-disable @typescript-eslint/no-unused-vars */
import { immer } from 'zustand/middleware/immer';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import moment from 'moment';

interface SearchState {
    searchInput: string;
    searchAutoCompleteData: any[];
    startDate: Date;
    endDate: Date;
}

export const useSearchAndDateRangeStateStore = create<SearchState>()(
    immer(
        devtools(set => ({
            searchInput: '',
            searchAutoCompleteData: [],
            startDate: moment().toDate(),
            endDate: moment().add(1, 'M').toDate(),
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
        state.startDate = startDate;
        state.endDate = endDate;
    });
};
