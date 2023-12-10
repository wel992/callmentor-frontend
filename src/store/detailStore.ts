/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export interface ServiceType {
    title: string;
    description: string;
    duration: string;
    services: [string, string][];
}

interface Store {
    name: string;
    jobTitle: string;
    location: string;
    introduction: string;
    tags: string[];
    price: string;
    serviceTypes: Partial<ServiceType>[];
    detailInfo: string;
}

export const useDetailStore = create<Store>()(
    immer(
        devtools(set => ({
            name: 'lalala',
            jobTitle: 'xixixi',
            location: 'Toronto',
            introduction: 'lulululul',
            tags: [ '666', '777' ],
            price: '67',
            serviceTypes: [
                {
                    title: 'Mock Interview',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '666', '777' ], [ '999', '000' ]],
                },
                {
                    title: 'Internal Referral',
                    description: 'lululululu',
                    duration: '60',
                    services: [[ '666', '777' ], [ '999', '000' ]],
                },
                {
                    title: 'Consulting',
                    description: 'lululululu',
                    duration: '60',
                    services: [[ '666', '777' ], [ '999', '000' ]],
                },
            ],
            detailInfo: 'lallalaa',
        })),
    ),
);