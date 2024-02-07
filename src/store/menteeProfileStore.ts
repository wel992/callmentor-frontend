/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Mentee } from '@/models/mentee';


export interface MenteeProfileStore {
    mentee?: Mentee;
    menteeInfoModalVisible: boolean;
    saving: boolean;
    initEntity: any;
}

const useMenteeProfileStore = create<MenteeProfileStore>()(
    immer(
        devtools(set => ({
            mentee: undefined,
            menteeInfoModalVisible: false,
            saving: false,
            initEntity: {},
        })),
    ),
);

export default useMenteeProfileStore;
