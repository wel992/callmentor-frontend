/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Meeting } from '@/models/meeting';


export interface PreparationStore {
    meeting?: Meeting;
    googleDriveFiles: any[];
}

const usePreparationStore = create<PreparationStore>()(
    immer(
        devtools(set => ({
            meeting: undefined,
            googleDriveFiles: [],
        })),
    ),
);

export default usePreparationStore;
