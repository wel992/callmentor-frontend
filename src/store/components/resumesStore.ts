/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Mentee } from '@/models/mentee';

export interface ResumesStore {
    loading: boolean;
    mentee?: Mentee;
}

const useResumesStore = create<ResumesStore>()(
    immer(
        devtools(set => ({
            loading: false,
            mentee: undefined,
        })),
    ),
);

export default useResumesStore;