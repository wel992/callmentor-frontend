/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Permission } from '@/models/permission';

export interface PermissionStore {
    permissions: Permission[];
    loading: boolean;
    saving: boolean;
}

const usePermissionStore = create<PermissionStore>()(
    immer(
        devtools(set => ({
            permissions: [],
            loading: true,
            saving: false,
        })),
    ),
);

export default usePermissionStore;
