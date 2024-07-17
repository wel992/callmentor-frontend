import {
    $createGet,
    $createPost,
} from '@/api/config';

export const getStripeAccountLink = $createGet<undefined, { url: string }>('/stripe/accountLink');

export const getStripeAccountSession = $createGet<undefined, { clientSecret: string }>('/stripe/accountSession');

export const checkStripeAccountLink = $createGet<undefined, { url: string }>('/stripe/check');

export const refreshStripeAccountLink = $createGet<undefined, { url: string }>('/stripe/refresh');

export const getExpressDashboard = $createGet<undefined, { url: string }>('/stripe/expressDashboard');