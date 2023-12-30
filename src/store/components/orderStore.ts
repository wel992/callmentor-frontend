/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Order } from '@/models/order';
import { Meeting } from '@/models/meeting';

export interface OrderStore {
    order?: Order;
    meetings: Meeting[];
    total: number;
}

const useOrderStore = create<OrderStore>()(
    immer(
        devtools(set => ({
            order: undefined,
            meetings: [],
            total: 0,
        })),
    ),
);

export default useOrderStore;