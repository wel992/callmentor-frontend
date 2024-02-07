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
    total: number;
    saving: boolean;
    loading: boolean;
}

const useCartStore = create<CartStore>()(
    immer(
        devtools(set => ({
            cartItems: [] as CartItem[],
            total: 0,
            saving: false,
            loading: false,
        })),
    ),
);

export default useCartStore;

export const loadCart = (): BasicCartItem[] => {
    const cartStr = Cookies.get('cart');
    return cartStr ? JSON.parse(Cookies.get('cart')) : [];
};

export const setCart = (cart: BasicCartItem[]) => {
    Cookies.set('cart', JSON.stringify(cart), { expires: new Date('2100-01-01T00:00Z') });
};

export const clearCart = () => {
    Cookies.remove('cart');
};

export const addItemToCart = (mentorId, serviceId, timeslotId, start) => {
    const cart = loadCart();
    let mentorCart = cart.find(item => item.mentorId === mentorId);
    if (!mentorCart) {
        mentorCart = {
            mentorId,
            items: [],
        };
        cart.push(mentorCart);
    }
    if (mentorCart.items.find(i =>
        i.serviceId === serviceId &&
        i.timeslotId === timeslotId &&
        i.start === start.toISOString())
    ) {
        Toast.success('Already added to cart!');
    } else {
        mentorCart.items.push({
            serviceId,
            timeslotId,
            checked: true,
            start: start.toISOString(),
        });
        setCart(cart);
        Toast.success('Added to cart!');
    }
};

export const checkOrUncheckCartItem = (mentorId, serviceId, timeslotId, checked) => {
    const cart = loadCart();
    let mentorCart = cart.find(item => item.mentorId === mentorId);
    if (!mentorCart) return;
    const item = mentorCart.items.find(i => i.serviceId === serviceId && i.timeslotId === timeslotId);
    if (!item) return;
    item.checked = checked;
    setCart(cart);
};

export const removeCartItem = (mentorId, serviceId, timeslotId) => {
    let cart = loadCart();
    let mentorCart = cart.find(item => item.mentorId === mentorId);
    if (!mentorCart) return;
    mentorCart.items = mentorCart.items.filter(i => i.serviceId !== serviceId || i.timeslotId !== timeslotId);
    if (mentorCart.items.length === 0) {
        // no items, remove mentor
        cart = cart.filter(m => m.mentorId !== mentorId);
    }
    setCart(cart);
};
