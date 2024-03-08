/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Service } from '@/models/service';

export interface MentorServiceStore {
    serviceSelected?: Service;
}

const useMentorServiceStore = create<MentorServiceStore>()(
    immer(
        devtools(set => ({
            serviceSelected: undefined,
        })),
    ),
);

export default useMentorServiceStore;
