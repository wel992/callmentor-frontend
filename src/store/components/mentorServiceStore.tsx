/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Service } from '@/models/service';
import { Space, Tooltip, Typography, Divider } from '@douyinfe/semi-ui';
import { IconInfoCircle } from '@douyinfe/semi-icons';

const { Text } = Typography;

const stripeFeePercentage = 0.045;

export interface MentorServiceStore {
    serviceSelected?: Service;
}

const useMentorServiceStore = create<MentorServiceStore>()(
    immer(
        devtools(set => ({
            serviceSelected: undefined,
        })),
    ),
);

export default useMentorServiceStore;

export const getServiceTypeConfig = (service) => {
    if (!service?.serviceType?.workflowConfig) {
        return [];
    }
    return JSON.parse(service?.serviceType?.workflowConfig);
};

export const resumeReviewPrice = (wordCount, hourlySalary) => {
    let price = 1 * hourlySalary;
    const over = wordCount - 500;
    if (over > 0) {
        price += Math.ceil(over / 100) * 0.2 * hourlySalary;
    }
    return parseFloat(price.toFixed(2));
};

export const resumeRewritePrice = hourlySalary => parseFloat((2.4 * 1 * hourlySalary).toFixed(2));

export const meetingPrice = (duration, hourlySalary) => parseFloat((1 * (duration / 60) * hourlySalary).toFixed(2));

// export const getServiceDurationOld = (service) => {
//     switch (service?.serviceType?.name.toLowerCase()) {
//     case 'interview training':
//         return 60;
//     case 'mock interview - bq':
//         return 60;
//     case 'mock interview - tech':
//         return 90;
//     case 'consulting':
//         return 60;
//     case 'linkedin review':
//         return 60;
//     default:
//         return 0;
//     }
// };

export const getServiceDuration = (service) => {
    const config = getServiceTypeConfig(service);
    let duration = 0;
    for (const step of config) {
        if (step.duration) {
            duration += step.duration;
        }
    }
    return duration;
};

export const calculateRecommandServicePrice = (service, hourlySalary, wordCount = 0) => {
    let price = 0;
    switch (service?.serviceType?.name.toLowerCase()) {
    case 'resume polishing (REMOVE FOR NOW)':
        price = resumeReviewPrice(wordCount, hourlySalary);
        break;
    case 'resume writing':
        price = resumeRewritePrice(hourlySalary);
        break;
    default:
        price = meetingPrice(getServiceDuration(service), hourlySalary);
        break;
    }
    return Math.round(price / 5) * 5 - 0.01;
};

export const servicePriceDisplay = (service, wordCount = 500, showDetails = false) => {
    let stripeFee = 0;
    switch (service?.serviceType?.name.toLowerCase()) {
    case 'resume polishing (REMOVE FOR NOW)':
        // eslint-disable-next-line no-case-declarations
        const overPricePer100 = Math.round((0.2 / 1.5) * service?.price / 5) * 5 - 0.01;
        // eslint-disable-next-line no-case-declarations
        const overPrice = wordCount > 500
            ? Math.ceil((wordCount - 500) / 100) * overPricePer100
            : 0;
        stripeFee = parseFloat(((service?.price + overPrice) * stripeFeePercentage).toFixed(2));
        return showDetails ? (
            <Space vertical align='start' className='w-100'>
                <div className='flex-space-between'>
                    <Text strong>
                        First 500 words
                    </Text>
                    <Text
                        strong
                        className='color-primary'
                    >
                        ${service?.price.toFixed(2)}
                    </Text>
                </div>
                { wordCount > 500 ? (
                    <div className='flex-space-between'>
                        <Space align='center'>
                            <Text strong>
                                {wordCount - 500} words over
                            </Text>
                            <Tooltip content={`$${overPricePer100.toFixed(2)} / 100 words over 500 words`}>
                                <IconInfoCircle />
                            </Tooltip>
                        </Space>
                        <Text
                            strong
                            className='color-primary'
                        >
                            ${overPrice.toFixed(2)}
                        </Text>
                    </div>
                ) : undefined }
                <div className='flex-space-between'>
                    <Space align='center'>
                        <Text strong>
                            Stripe Fee
                        </Text>
                        <Tooltip content={'Callmentor processes transactions through Stripe, and this fee is charged by Stripe.'}>
                            <IconInfoCircle />
                        </Tooltip>
                    </Space>
                    <Text
                        strong
                        className='color-primary'
                    >
                        ${stripeFee.toFixed(2)}
                    </Text>
                </div>
                <Divider margin='2%' />
                <div className='flex-space-between'>
                    <Text strong>
                        Total
                    </Text>
                    <Text
                        strong
                        className='color-primary'
                    >
                        ${(service?.price + overPrice + stripeFee).toFixed(2)}
                    </Text>
                </div>
            </Space>
        ) : (
            <Space align='center'>
                <Text strong>
                    ${service?.price.toFixed(2)}
                </Text>
                <Tooltip
                    content={
                        <>
                            <div>
                            First 500 words: ${service?.price.toFixed(2)}.
                            </div>
                            <div>
                            For every 100 words over 500: ${overPricePer100.toFixed(2)}.
                            </div>
                        </>
                    }
                >
                    <IconInfoCircle />
                </Tooltip>
            </Space>
        );
    default:
        stripeFee = parseFloat((service?.price * stripeFeePercentage).toFixed(2));
        return showDetails ? (
            <Space vertical align='start' className='w-100'>
                <div className='flex-space-between'>
                    <Text strong>
                            Service Fee
                    </Text>
                    <Text strong className='color-primary'>
                        {service && service.price === 0 ? 'Free' : `$${service?.price.toFixed(2)}`}
                    </Text>
                </div>
                <div className='flex-space-between'>
                    <Text strong>
                            Stripe Fee
                    </Text>
                    <Text strong className='color-primary'>
                        {service && service.price === 0 ? 'Free' : `$${stripeFee.toFixed(2)}`}
                    </Text>
                </div>
                <Divider margin='2%' />
                <div className='flex-space-between'>
                    <Text strong>
                        Total
                    </Text>
                    <Text
                        strong
                        className='color-primary'
                    >
                        ${(service?.price + stripeFee).toFixed(2)}
                    </Text>
                </div>
            </Space>

        ) : (
            <Text strong>
                {service && service.price === 0 ? 'Free' : `$${service?.price.toFixed(2)}`}
            </Text>
        );
    }
};
