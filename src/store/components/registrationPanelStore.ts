/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface RegistrationPanelStore {
    steps: any[];
    currentStep: number;
    subSteps: any[];
    currentSubStep: number;
    loading: boolean;
    statusChanging: boolean;
}

const useRegistrationPanelStore = create<RegistrationPanelStore>()(
    immer(
        devtools(set => ({
            steps: [],
            currentStep: 0,
            subSteps: [],
            currentSubStep: 0,
            loading: false,
            statusChanging: false,
        })),
    ),
);

export default useRegistrationPanelStore;