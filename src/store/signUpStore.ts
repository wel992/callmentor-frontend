/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface SignUpStore {
    waitSeconds: number;
    wait: boolean;
    errorMessage: string;
    loading: boolean;
}

const useSignUpStore = create<SignUpStore>()(
    immer(
        devtools(set => ({
            waitSeconds: 0,
            wait: false,
            errorMessage: '',
            loading: false,
        })),
    ),
);

export default useSignUpStore;
