/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Mentee } from '@/models/mentee';


export interface MenteeResumeStore {
    mentee?: Mentee;
    resumeModalVisible: boolean;
    saving: boolean;
    initEntity: any;
}

const useMenteeResumeStore = create<MenteeResumeStore>()(
    immer(
        devtools(set => ({
            mentee: undefined,
            resumeModalVisible: false,
            saving: false,
            initEntity: {},
        })),
    ),
);

export default useMenteeResumeStore;
