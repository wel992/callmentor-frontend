/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import { EntityMetadata } from '@/models/generalEntity';

export interface SignUpStore {
    waitSeconds: number;
    wait: boolean;
}

const useSignUpStore = create<SignUpStore>()(
    immer(
        devtools(set => ({
            waitSeconds: 0,
            wait: false,
        })),
    ),
);

export default useSignUpStore;
