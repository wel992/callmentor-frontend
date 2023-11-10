/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import { EntityMetadata } from '@/models/generalEntity';

export interface GeneralEntityDetailsStore {
  entityMetadata?: EntityMetadata;
  initEntity?: any;
  loading: boolean;
  saving: boolean;
  handleSubmit: (values: any) => void;
}

const useGeneralEntityDetailsStore = create<GeneralEntityDetailsStore>()(
    immer(
        devtools(set => ({
            entityMetadata: undefined,
            initEntity: {},
            loading: true,
            saving: false,
            handleSubmit: (values: any) => {},
        })),
    ),
);

export default useGeneralEntityDetailsStore;
