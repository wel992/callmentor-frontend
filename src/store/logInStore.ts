/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface LogInStore {
    errorMessage: string;
    loading: boolean;
}

const useLogInStore = create<LogInStore>()(
    immer(
        devtools(set => ({
            errorMessage: '',
            loading: false,
        })),
    ),
);

export default useLogInStore;
