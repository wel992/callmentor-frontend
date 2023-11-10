/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import { EntityMetadata } from '@/models/generalEntity';

export interface GeneralEntityStore {
  tableKey: number;
  entityMetadata?: EntityMetadata;
  loading: boolean;
  getPage: (page: number, searchText: string) => Promise<any>;
  create: () => void;
  edit: (id: number) => void;
  delete: (id: number) => Promise<any>;
}

const useGeneralEntityStore = create<GeneralEntityStore>()(
    immer(
        devtools(set => ({
            tableKey: 0,
            entityMetadata: undefined,
            loading: true,
            getPage: (page = 1, searchText = '') =>
                new Promise((resolve, reject) => {
                    resolve([]);
                }),
            create: () => {},
            edit: (id: number) => {},
            delete: (id: number) =>
                new Promise((resolve, reject) => {
                    resolve(null);
                }),
        })),
    ),
);

export default useGeneralEntityStore;
