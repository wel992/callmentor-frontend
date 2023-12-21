/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { CartItem } from '@/models/CartItem';

export interface CartStore {
    cartItems: CartItem[];
}

const useCartStore = create<CartStore>()(
    immer(
        devtools(set => ({
            cartItems: [],
        })),
    ),
);

export default useCartStore;
