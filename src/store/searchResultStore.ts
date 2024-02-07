/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { ReactNode } from 'react';
import { Mentor } from '@/models/mentor';


export interface SearchResultStore {
    getPage: (page: number) => Promise<any>;
}

const useSearchResultStore = create<SearchResultStore>()(
    immer(
        devtools(set => ({
            getPage: (page = 1) =>
                new Promise((resolve, reject) => {
                    resolve([]);
                }),
        })),
    ),
);

export default useSearchResultStore;
