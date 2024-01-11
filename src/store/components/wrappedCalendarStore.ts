/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import moment from 'moment';

export const getStart = (displayValue, mode) => {
    switch (mode) {
    case 'month':
        return moment(displayValue).startOf('month').add(-7, 'd').toISOString();
    case 'week':
        return moment(displayValue).startOf('week').toISOString();
    case 'day':
    default:
        return moment(displayValue).startOf('day').toISOString();
    }
};

export const getEnd = (displayValue, mode) => {
    switch (mode) {
    case 'month':
        return moment(displayValue).endOf('month').add(7, 'd').toISOString();
    case 'week':
        return moment(displayValue).endOf('week').toISOString();
    case 'day':
    default:
        return moment(displayValue).endOf('day').toISOString();
    }
};

export const getTitle = (displayValue, mode) => {
    switch (mode) {
    case 'month':
        return moment(displayValue).format('YYYY-MM');
    case 'week':
        return moment(displayValue).startOf('week').format('YYYY-MM-DD');
    case 'day':
    default:
        return moment(displayValue).format('YYYY-MM-DD');
    }
};

export interface WrappedCalendarStore {
    mode: 'month' | 'range' | 'day' | 'week';
    displayValue: Date;
    step: 'M' | 'd' | 'w';
    title: string;
    start: string;
    end: string;
}

const useWrappedCalendarStore = create<WrappedCalendarStore>()(
    immer(
        devtools(set => ({
            mode: 'month',
            displayValue: new Date(),
            step: 'M',
            title: getTitle(new Date(), 'month'),
            start: getStart(new Date(), 'month'),
            end: getEnd(new Date(), 'month'),
        })),
    ),
);

export default useWrappedCalendarStore;
