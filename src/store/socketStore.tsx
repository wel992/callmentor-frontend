/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { io, Socket } from 'socket.io-client';
import Cookies from 'js-cookie';
import { Notification } from '@douyinfe/semi-ui';

export interface SocketStore {
    socket: Socket;
}

const setSocket = () => {
    const token = Cookies.get('token') || import.meta.env.VITE_APP_BASE_TOKEN;
    const socket = io(import.meta.env.VITE_APP_BASE_API, {
        extraHeaders: {
            Authorization: `Bearer ${token}`,
        },
    });
    socket.on('message', (data) => {
        console.log('connected', data);
    });
    socket.on('error', (data) => {
        console.error('error', data);
    });
    socket.on('notification', (data) => {
        // console.log('notification', data);
        Notification.open({
            title: 'Message',
            content: <div dangerouslySetInnerHTML={{ __html: data }} />,
            duration: 5,
            className: 'notification-fly',
        });
    });
    return { socket };
};

const useSocketStore = create<SocketStore>()(
    immer(
        devtools(set => (setSocket())),
    ),
);

export const setSocketStore = () => {
    useSocketStore.setState(setSocket());
};

export default useSocketStore;
