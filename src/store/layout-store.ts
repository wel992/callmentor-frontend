import { immer } from 'zustand/middleware/immer';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface LayoutState {
    showSearchBarAndDatePicker: boolean;
}

export const useLayoutStateStore = create<LayoutState>()(
    immer(
        devtools(set => ({
            showSearchBarAndDatePicker: false,
        })),
    ),
);

export const setIfSearchBarAndDatePickerShow = (show: boolean) => {
    useLayoutStateStore.setState((state) => {
        state.showSearchBarAndDatePicker = show;
    });
};
