/* eslint-disable @typescript-eslint/no-unused-vars */
import { validateKey } from '@/store/utils';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

// ======================= Login Store ========================
export interface LoginFormStore {
    username?: string;
    password?: string;
}

export const useLoginFormStore = create<LoginFormStore>()(
    immer(
        devtools(set => ({
            username: undefined,
            password: undefined,
        })),
    ),
);

export const setLoginField = (fields: LoginFormStore) => {
    const { username, password } = fields;
    useLoginFormStore.setState((state) => {
        [ state.username, state.password ] = [ username, password ];
    });
};

export const validateLoginStateKey = validateKey<LoginFormStore>;


// ======================= Sign Up Store ========================

export interface SignUpFormStore {
    username?: string;
    password?: string;
}

export const useSignUpFormStore = create<SignUpFormStore>()(
    immer(
        devtools(set => ({
            username: '',
            password: '',
        })),
    ),
);



