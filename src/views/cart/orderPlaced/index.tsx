import { Banner } from '@douyinfe/semi-ui';
// import Order from '@/components/order';

const OrderPlaced = () => {
    return (
        <>
            <Banner
                closeIcon={null}
                type='success'
                description='Your order is placed successfully!'
            />
            {/* <Order orderId={52} /> */}
        </>

    );
};

export default OrderPlaced;