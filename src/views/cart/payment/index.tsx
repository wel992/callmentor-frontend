import usePaymentStore from '@/store/paymentStore';
import { loadStripe } from '@stripe/stripe-js';
import {
    EmbeddedCheckoutProvider,
    EmbeddedCheckout,
} from '@stripe/react-stripe-js';
import { getPaymentSession } from '@/api/models/order';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

const Payment = () => {
    const { orderId } = useParams();
    const { clientSecret } = usePaymentStore();
    const stripePromise = loadStripe(import.meta.env.VITE_APP_STRIPE_PUBLISHABLE_KEY);

    useEffect(() => {
        const numId = parseInt(orderId || '-1');
        if (numId > 0) {
            getPaymentSession(numId)().send().then((result) => {
                usePaymentStore.setState((state) => {
                    state.clientSecret = result.clientSecret;
                });
            });
        }
    }, [orderId]);

    return (
        <>
            {clientSecret && (
                <EmbeddedCheckoutProvider
                    stripe={stripePromise}
                    options={{ clientSecret }}
                >
                    <EmbeddedCheckout />
                </EmbeddedCheckoutProvider>
            )}
        </>

    );
};

export default Payment;