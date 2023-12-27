/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface MentorServiceStore {
    services: any[];
    timeslots: any[];
    events: any[];
    timeslotSelected: any;
    serviceSelected: any;
    serviceModalVisible: boolean;
    timeslotModalVisible: boolean;
    saving: boolean;
}

const useMentorServiceStore = create<MentorServiceStore>()(
    immer(
        devtools(set => ({
            services: [],
            timeslots: [],
            events: [] as any[],
            serviceSelected: undefined,
            timeslotSelected: undefined,
            serviceModalVisible: false,
            timeslotModalVisible: false,
            saving: false,
        })),
    ),
);

export default useMentorServiceStore;
