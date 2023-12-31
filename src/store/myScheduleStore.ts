/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Mentor } from '@/models/mentor';
import { Meeting } from '@/models/meeting';


export interface MyScheduleStore {
    meetings: Meeting[];
    tab: string;
    events: any[];
}

const useMyScheduleStore = create<MyScheduleStore>()(
    immer(
        devtools(set => ({
            meetings: [],
            tab: 'Upcoming',
            events: [],
        })),
    ),
);

export default useMyScheduleStore;
