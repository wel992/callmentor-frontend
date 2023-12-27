/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { BasicCartItem, CartItem } from '@/models/CartItem';
import Cookies from 'js-cookie';
import { Toast } from '@douyinfe/semi-ui';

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

export const loadCart = (): BasicCartItem[] => {
    const cartStr = Cookies.get('cart');
    return cartStr ? JSON.parse(Cookies.get('cart')) : [];
};

export const addItemToCart = (mentorId, serviceId, timeslotId) => {
    const cart = loadCart();
    let mentorCart = cart.find(item => item.mentorId === mentorId);
    if (!mentorCart) {
        mentorCart = {
            mentorId,
            items: [],
        };
        cart.push(mentorCart);
    }
    if (mentorCart.items.find(i => i.serviceId === serviceId && i.timeslotId === timeslotId)) {
        Toast.success('Already added to cart!');
    } else {
        mentorCart.items.push({
            serviceId,
            timeslotId,
        });
        Cookies.set('cart', JSON.stringify(cart));
        Toast.success('Added to cart!');
    }
};
