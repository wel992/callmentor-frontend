/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { File } from '@/models/file';

export interface CommentsStore {
    initEntity: any;
    comment?: string;
}

const useCommentsStore = create<CommentsStore>()(
    immer(
        devtools(set => ({
            initEntity: {
                comment: '',
            },
            comment: '',
        })),
    ),
);

export default useCommentsStore;