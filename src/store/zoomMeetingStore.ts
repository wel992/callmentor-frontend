/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { EmbeddedClient } from '@zoom/meetingsdk/embedded';


export interface ZoomMeetingStore {
    status: 'init' | 'inProgress' | 'done';
    zoomClient?: typeof EmbeddedClient;
}

const useZoomMeetingStore = create<ZoomMeetingStore>()(
    immer(
        devtools(set => ({
            status: 'init',
            zoomClient: undefined,
        })),
    ),
);

export default useZoomMeetingStore;
