/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Meeting } from '@/models/meeting';


export interface PreparationStore {
    meeting?: Meeting;
    formMetadata?: any;
    saving: boolean;
}

const usePreparationStore = create<PreparationStore>()(
    immer(
        devtools(set => ({
            meeting: undefined,
            formMetadata: undefined,
            saving: false,
        })),
    ),
);

export default usePreparationStore;
