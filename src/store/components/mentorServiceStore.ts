/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { Service } from '@/models/service';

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

export const resumeReviewPrice = (wordCount, hourlySalary) => {
    let price = 1.5 * hourlySalary;
    const over = wordCount - 500;
    if (over > 0) {
        price += Math.ceil(over / 100) * 0.2 * hourlySalary;
    }
    return parseFloat(price.toFixed(2));
};

export const resumeReviewPriceDisplay = hourlySalary =>
    `$${(1.5 * hourlySalary).toFixed(2)} / first 500 words + $${(0.2 * hourlySalary).toFixed(2)} / 100 words over 500 words`;

export const resumeRewritePrice = hourlySalary => parseFloat((2.4 * 1.5 * hourlySalary).toFixed(2));

export const meetingPrice = (duration, hourlySalary) => parseFloat((1.7 * (duration / 60) * hourlySalary).toFixed(2));

export const getServiceDuration = (service) => {
    switch (service.serviceType.name.toLowerCase()) {
    case 'interview training':
        return 60;
    case 'mock interview - bq':
        return 60;
    case 'mock interview - tech':
        return 90;
    case 'consulting':
        return 60;
    case 'linkedin review':
        return 60;
    default:
        return 0;
    }
};

export const calculateRecommandServicePrice = (service, hourlySalary, wordCount = 0) => {
    let price = 0;
    switch (service.serviceType.name.toLowerCase()) {
    case 'resume review':
        price = resumeReviewPrice(wordCount, hourlySalary);
        break;
    case 'resume rewrite':
        price = resumeRewritePrice(hourlySalary);
        break;
    default:
        price = meetingPrice(getServiceDuration(service), hourlySalary);
        break;
    }
    return Math.round(price / 5) * 5 - 0.01;
};
