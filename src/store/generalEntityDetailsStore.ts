/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface GeneralEntityDetailsStore {
    fieldConfigs: any[];
    initEntity?: any;
    loading: boolean;
    saving: boolean;
    handleSubmit: (values: any) => void;
}

const useGeneralEntityDetailsStore = create<GeneralEntityDetailsStore>()(
    immer(
        devtools(set => ({
            fieldConfigs: [],
            initEntity: {},
            loading: true,
            saving: false,
            handleSubmit: (values: any) => {},
        })),
    ),
);

export default useGeneralEntityDetailsStore;
