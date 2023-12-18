/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export interface ServiceType {
    id: string;
    title: string;
    description: string;
    duration: string;
    services: [string, string][]; // utc timestamp
}

interface Store {
    imgSrc: string;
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
            imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
            name: 'lalala',
            jobTitle: 'xixixi',
            location: 'Toronto',
            introduction: 'lulfjsdoafjsiodiffjiodsajfido jafiodjsaiofjfjioasfjiodsaj fiojsdaojfiosjadiofj ioasjfiodjaiofjiosajfijsdiaofjiosjdafijisod    ajfiosululul',
            tags: [ '666', '777' ],
            price: '67',
            serviceTypes: [
                {
                    id: '111',
                    title: 'Mock Interview',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '2023-12-01T07:15:16.709Z', '2023-12-01T09:15:16.112Z' ], [ '2023-12-02T07:15:16.709Z', '2023-12-01T15:57:49.112Z' ]],
                },
                {
                    id: '222',
                    title: 'Internal Referral',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '2023-12-01T07:15:16.709Z', '2023-12-01T09:15:16.112Z' ], [ '2023-12-02T07:15:16.709Z', '2023-12-01T15:57:49.112Z' ]],
                },
                {
                    id: '333',
                    title: 'Consulting',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '2023-12-01T07:15:16.709Z', '2023-12-01T09:15:16.112Z' ], [ '2023-12-02T07:15:16.709Z', '2023-12-01T15:57:49.112Z' ]],
                },
                {
                    title: 'Consulting',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '2023-12-01T07:15:16.709Z', '2023-12-01T09:15:16.112Z' ], [ '2023-12-02T07:15:16.709Z', '2023-12-01T15:57:49.112Z' ]],
                },
                {
                    title: 'Consulting',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '2023-12-01T07:15:16.709Z', '2023-12-01T09:15:16.112Z' ], [ '2023-12-02T07:15:16.709Z', '2023-12-01T15:57:49.112Z' ]],
                },
                {
                    title: 'Consulting',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '2023-12-01T07:15:16.709Z', '2023-12-01T09:15:16.112Z' ], [ '2023-12-02T07:15:16.709Z', '2023-12-01T15:57:49.112Z' ]],
                },
                {
                    title: 'Consulting',
                    description: 'lululululu',
                    duration: '120',
                    services: [[ '2023-12-01T07:15:16.709Z', '2023-12-01T09:15:16.112Z' ], [ '2023-12-02T07:15:16.709Z', '2023-12-01T15:57:49.112Z' ]],
                },
            ],
            detailInfo: 'lallalaa',
        })),
    ),
);