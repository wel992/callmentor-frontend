/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { EmotionJSX } from '@emotion/react/types/jsx-namespace';
import { ColumnProps } from '@douyinfe/semi-ui/lib/es/table';

export interface TableListStore {
  columns: ColumnProps<any>[];
  data: any[];
  total: number;
  currentPage: number;
  loading: boolean;
}

const useTableListStore = create<TableListStore>()(
    immer(
        devtools(set => ({
            columns: [],
            data: [],
            total: 0,
            currentPage: 1,
            loading: false,
        })),
    ),
);

export default useTableListStore;
