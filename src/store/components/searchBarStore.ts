/* eslint-disable @typescript-eslint/no-unused-vars */
import { immer } from 'zustand/middleware/immer';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import moment from 'moment';

interface SearchBarState {
    searchInput: string;
    searchAutoCompleteData: any[];
    startDate: Date;
    endDate: Date;
}

export const useSearchBarState = create<SearchBarState>()(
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
    useSearchBarState.setState((state) => {
        state.searchInput = searchStr;
    });
    console.log(useSearchBarState.getState().searchInput);
};

export const setSearchAutoCompleteData = (data: number[]) => {
    useSearchBarState.setState((state) => {
        state.searchAutoCompleteData = [];
    });
};

export const setDate = (startDate: Date, endDate: Date) => {
    useSearchBarState.setState((state) => {
        state.startDate = startDate;
        state.endDate = endDate;
    });
};
