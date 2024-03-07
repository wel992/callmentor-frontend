/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { File } from '@/models/file';

export interface ResumesStore {
    uploading: boolean;
    resumes: File[];
    initEntity: any;
}

const useResumesStore = create<ResumesStore>()(
    immer(
        devtools(set => ({
            uploading: false,
            resumes: [],
            initEntity: {
                resumes: undefined,
            },
        })),
    ),
);

export default useResumesStore;