/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Service } from '@/models/service';
import { Timeslot } from '@/models/timeslot';

export interface MentorServiceStore {
    services: Service[];
    timeslots: Timeslot[];
    events: any[];
    timeslotSelected?: Timeslot & { date: Date };
    serviceSelected?: Service;
    serviceModalVisible: boolean;
    timeslotModalVisible: boolean;
    meetingModalVisible: boolean;
    saving: boolean;
    servicesLoading: boolean;
    timeslotsLoading: boolean;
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
            meetingModalVisible: false,
            saving: false,
            servicesLoading: false,
            timeslotsLoading: false,
        })),
    ),
);

export default useMentorServiceStore;
