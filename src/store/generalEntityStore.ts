/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import { EntityMetadata } from '@/models/generalEntity';

export interface GeneralEntityStore {
  entityMetadata?: EntityMetadata;
  loading: boolean;
  getPage: (page: number, searchText: string) => Promise<any>;
}

const useGeneralEntityStore = create<GeneralEntityStore>()(
    immer(
        devtools(set => ({
            entityMetadata: undefined,
            loading: true,
            getPage: (page = 1, searchText = '') =>
                new Promise((resolve, reject) => {
                    resolve([]);
                }),
        })),
    ),
);

export default useGeneralEntityStore;
