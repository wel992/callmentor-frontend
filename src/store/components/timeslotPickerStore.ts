/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Timeslot } from '@/models/timeslot';

export interface TimeslotPickerStore {
    timeslotPicked?: { timeslot: Timeslot; start: string };
}

const useTimeslotPickerStore = create<TimeslotPickerStore>()(
    immer(
        devtools(set => ({
            timeslotPicked: undefined,
        })),
    ),
);

export default useTimeslotPickerStore;
