export const resumeReviewPrice = (wordCount, hourlySalary) => {
    let price = 1.5 * hourlySalary;
    const over = wordCount - 500;
    if (over > 0) {
        price += Math.ceil(over / 100) * 0.2 * hourlySalary;
    }
    return price.toFixed(2);
};

export const resumeReviewPriceDisplay = hourlySalary =>
    `$${(1.5 * hourlySalary).toFixed(2)} / first 500 words + $${(0.2 * hourlySalary).toFixed(2)} / 100 words over 500 words`;

export const resumeRewritePrice = hourlySalary => (2.4 * 1.5 * hourlySalary).toFixed(2);

export const meetingPrice = (duration, hourlySalary) => (1.7 * (duration / 60) * hourlySalary).toFixed(2);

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

export const displayServicePrice = (service, hourlySalary) => {
    switch (service.serviceType.name.toLowerCase()) {
    case 'resume review':
        return resumeReviewPriceDisplay(hourlySalary);
    case 'resume rewrite':
        return `$${resumeRewritePrice(hourlySalary)}`;
    default:
        return `$${meetingPrice(getServiceDuration(service), hourlySalary)}`;
    }
};

export const calculateServicePrice = (service, hourlySalary, wordCount = 0) => {
    switch (service.serviceType.name.toLowerCase()) {
    case 'resume review':
        return resumeReviewPrice(wordCount, hourlySalary);
    case 'resume rewrite':
        return resumeRewritePrice(hourlySalary);
    default:
        return meetingPrice(getServiceDuration(service), hourlySalary);
    }
};