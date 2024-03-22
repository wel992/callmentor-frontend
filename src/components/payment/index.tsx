import { loadStripe } from '@stripe/stripe-js';
import {
    EmbeddedCheckoutProvider,
    EmbeddedCheckout,
} from '@stripe/react-stripe-js';
import { getPaymentSessionSecret } from '@/api/models/order';
import { useEffect, useState } from 'react';

const Payment = ({ paymentSessionId }) => {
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
        <div className='w-100'>
            {clientSecret && (
                <EmbeddedCheckoutProvider
                    stripe={stripePromise}
                    options={{ clientSecret }}
                >
                    <EmbeddedCheckout />
                </EmbeddedCheckoutProvider>
            )}
        </div>

    );
};

export default Payment;