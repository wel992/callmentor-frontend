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
    getPage: (page: number) => Promise<any>;
    calendarLoading: boolean;
    meetingSelectedId: number;
}

const useMyScheduleStore = create<MyScheduleStore>()(
    immer(
        devtools(set => ({
            meetings: [],
            tab: 'Upcoming',
            events: [],
            getPage: (page = 1) =>
                new Promise((resolve, reject) => {
                    resolve([]);
                }),
            calendarLoading: true,
            meetingSelectedId: -1,
        })),
    ),
);

export default useMyScheduleStore;
