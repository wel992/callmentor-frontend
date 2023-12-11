/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

const timeSlots = [
    {
        id: 1,
        mentorId: 1,
        start: '2023-12-12T12:00:00.000Z',
        end: '2023-12-12T13:00:00.000Z',
        servicesAccepted: [
            {
                id: 1,
                serviceType: {
                    id: 1,
                    name: 'Consulting',
                },
                description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
                price: 200,
            },
            {
                id: 2,
                serviceType: {
                    id: 2,
                    name: 'Mock Interview',
                },
                description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
                price: 300,
            },
        ],
    },
    {
        id: 2,
        mentorId: 1,
        start: '2023-12-13T23:00:00.000Z',
        end: '2023-12-13T23:30:00.000Z',
        servicesAccepted: [
            {
                id: 2,
                serviceType: {
                    id: 2,
                    name: 'Mock Interview',
                },
                description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
                price: 300,
            },
        ],
    },
];

const timeSlotsToEvents = (timeSlots) => {
    return timeSlots.map(t => ({
        key: t.id.toString(),
        start: new Date(t.start),
        end: new Date(t.end),
        children: t.servicesAccepted.map(s => s.serviceType.name).join(', '),
    }));
};

export interface MentorProfileStore {
    mentor: any;
    timeSlots: any[];
    events: any[];
}

const useMentorProfileStore = create<MentorProfileStore>()(
    immer(
        devtools(set => ({
            mentor: {
                id: -1,
                user: {
                    avatar: {
                        location: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/sky.jpg',
                    },
                    firstName: 'Shamao',
                    lastName: 'Da',
                },
                location: {
                    id: 1,
                    city: 'Calgary',
                },
                jobTitle: {
                    id: 1,
                    name: 'Senior Development Engineer',
                },
                company: {
                    id: 1,
                    name: 'Amazon',
                },
                field: {
                    id: 1,
                    name: 'Software',
                },
                entryDate: '2023-12-10T07:04:05.002Z',
                service: [
                    {
                        id: 1,
                        serviceType: {
                            id: 1,
                            name: 'Consulting',
                        },
                        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
                        price: 200,
                    },
                    {
                        id: 2,
                        serviceType: {
                            id: 2,
                            name: 'Mock Interview',
                        },
                        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
                        price: 300,
                    },
                ],
            },
            timeSlots: timeSlots,
            events: timeSlotsToEvents(timeSlots),
        })),
    ),
);

export default useMentorProfileStore;
