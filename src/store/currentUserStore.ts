/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { User } from '@/models/user';
import { getCurrentUser } from '@/api/models/auth';
import Cookies from 'js-cookie';

export interface CurrentUserStore {
    currentUser?: User;
}

const useCurrentUserStore = create<CurrentUserStore>()(
    immer(
        devtools(set => ({
            currentUser: undefined,
        })),
    ),
);

export const fetchCurrentUser = async () => {
    const user = await getCurrentUser().send();
    // console.log(user);
    useCurrentUserStore.setState((state) => {
        state.currentUser = user;
    });
    return user;
};

// fetchCurrentUser();

export default useCurrentUserStore;

export const isLoggedIn = () => {
    return !!Cookies.get('token');
};
