/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
// import { accessAction } from '@alova/scene-react';
// import { IDelegatedActionsHandlers } from '@/store/storeType';

export interface Post {
    avatar: string;
    favourites: number;
    imageId: string;
    likes: number;
    nickname: string;
    title: string;
}

export interface Loadings {
    postDataLoading?: boolean;
}

export interface Store {
    posts: Post[];
    loadings?: Loadings;
}

const useHomeStore = create<Store>()(
    immer(
        devtools(set => ({
            posts: [],
            loadings: {
                postDataLoading: undefined,
            },
        })),
    ),
);

export const setLoadings = (loadings: Loadings) => {
    useHomeStore.setState((state) => {
        state.loadings = { ...state.loadings, ...loadings };
    });
};

export const setStoreData = (posts: Post[]) => {
    useHomeStore.setState((state) => {
        state.posts = posts;
    });
};

// export const setStoreData1 = () => {
//     accessAction('getData1', async (delegatedActions: IDelegatedActionsHandlers) => {
//         const data = await delegatedActions.send();
//         useHomeStore.setState((state) => {
//             state.posts = data;
//         });
//     });

//     useHomeStore.setState((state) => {
//         state.posts = posts;
//     });
// };

// export const initialization = () => {
//     setStoreData1();
// };

export default useHomeStore;
