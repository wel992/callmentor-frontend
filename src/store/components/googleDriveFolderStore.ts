/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Meeting } from '@/models/meeting';


export interface GoogleDriveFolderStore {
    googleDriveFiles: any[];
    uploadFileModalVisible: boolean;
    saving: boolean;
    loading: boolean;
}

const useGoogleDriveFolderStore = create<GoogleDriveFolderStore>()(
    immer(
        devtools(set => ({
            googleDriveFiles: [],
            uploadFileModalVisible: false,
            saving: false,
            loading: false,
        })),
    ),
);

export default useGoogleDriveFolderStore;
