/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Timeslot } from '@/models/timeslot';

export interface MentorTimeslotStore {
    timeslotSelected?: Timeslot & { date: Date };
}

const useMentorTimeslotStore = create<MentorTimeslotStore>()(
    immer(
        devtools(set => ({
            timeslotSelected: undefined,
        })),
    ),
);

export default useMentorTimeslotStore;
