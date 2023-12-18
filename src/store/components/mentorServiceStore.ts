/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

const services = [
    {
        id: 1,
        serviceTypeId: 1,
        serviceType: {
            id: 1,
            name: 'Consulting',
        },
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
        price: 200,
        duration: 60,
    },
    {
        id: 2,
        serviceType: {
            id: 2,
            name: 'Mock Interview',
        },
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
        price: 300,
        duration: 120,
    },
    {
        id: 3,
        serviceType: {
            id: 3,
            name: 'Resume Review',
        },
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
        price: 150,
        duration: 120,
    },
    {
        id: 4,
        serviceType: {
            id: 3,
            name: 'Resume Review',
        },
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
        price: 75.55,
        duration: 60,
    },
];

const timeslots = [
    {
        id: 1,
        mentorId: 1,
        start: '2023-12-12T18:00:00.000Z',
        end: '2023-12-12T20:00:00.000Z',
        servicesAccepted: [ services[1], services[2] ],
    },
    {
        id: 2,
        mentorId: 1,
        start: '2023-12-13T23:00:00.000Z',
        end: '2023-12-14T00:00:00.000Z',
        servicesAccepted: [services[0]],
    },
    {
        id: 3,
        mentorId: 1,
        start: '2023-12-14T21:00:00.000Z',
        end: '2023-12-14T23:00:00.000Z',
        servicesAccepted: [services[1]],
    },
];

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
            services: services,
            timeslots: timeslots,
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
