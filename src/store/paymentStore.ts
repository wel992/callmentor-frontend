/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';


export interface PaymentStore {
    clientSecret: string;
}

const usePaymentStore = create<PaymentStore>()(
    immer(
        devtools(set => ({
            clientSecret: '',
        })),
    ),
);

export default usePaymentStore;
