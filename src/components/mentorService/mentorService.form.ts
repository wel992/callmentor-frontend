import { calculateRecommandServicePrice } from '@/store/components/mentorServiceStore';

export const serviceFormMetadata = (service, mentor) => (service && service.serviceType && service.serviceType.name === 'Free Session' ? [
    {
        key: 'description',
        type: 'textarea',
        subType: '',
        fieldName: 'Description',
        required: true,
    },
] : [
    {
        key: 'description',
        type: 'textarea',
        subType: '',
        fieldName: 'Description',
        required: true,
    },
    {
        key: 'price',
        type: 'inputnumber',
        subType: '',
        fieldName: 'Price (CAD)',
        precision: 2,
        min: 20,
        required: true,
        extraText: `recommend: $${calculateRecommandServicePrice(service, mentor?.hourlySalary || 0, 500)}. Price cannot be lower than $20`,
    },
    {
        key: 'files',
        type: 'multiselect',
        subType: 'File',
        fieldName: 'Files',
        required: false,
        isPrivate: true,
    },
]);