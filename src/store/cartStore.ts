/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { CartItem } from '@/models/CartItem';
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

export const loadCart = (): number[] => {
    const cartStr = Cookies.get('cart');
    return cartStr ? JSON.parse(Cookies.get('cart')) : [];
};

export const setCart = (cart: number[]) => {
    Cookies.set('cart', JSON.stringify(cart), { expires: new Date('2100-01-01T00:00Z') });
};

export const clearCart = () => {
    Cookies.remove('cart');
};

export const addItemToCart = (serviceId) => {
    const cart = loadCart();
    if (cart.find(i => i === serviceId)
    ) {
        Toast.success('Already added to wishlist!');
    } else {
        cart.push(serviceId);
        setCart(cart);
        Toast.success('Added to wishlist!');
    }
};

export const removeItemFromCart = (serviceId) => {
    const cart = loadCart();
    const newCart = cart.filter(i => i !== serviceId);
    setCart(newCart);
    Toast.success('Removed from wishlist!');
};

export const checkItemInCart = (serviceId) => {
    const cart = loadCart();
    return cart.find(i => i === serviceId);
};

export const cartToBasicCart = (cart: CartItem[]): number[] => {
    const basicCart: number[] = [];
    for (const mentorCart of cart) {
        for (const service of mentorCart.services) {
            basicCart.push(service.id);
        }
    }
    return basicCart;
};


