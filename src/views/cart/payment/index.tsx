import { loadStripe } from '@stripe/stripe-js';
import {
    EmbeddedCheckoutProvider,
    EmbeddedCheckout,
} from '@stripe/react-stripe-js';
import { getPaymentSessionSecret } from '@/api/models/order';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const Payment = () => {
    const { paymentSessionId } = useParams();
    const [ clientSecret, setClientSecret ] = useState('');
    const stripePromise = loadStripe(import.meta.env.VITE_APP_STRIPE_PUBLISHABLE_KEY);

    useEffect(() => {
        if (paymentSessionId) {
            getPaymentSessionSecret(paymentSessionId)().send().then((result) => {
                setClientSecret(result.clientSecret);
            });
        }
    }, [paymentSessionId]);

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