import moment from 'moment';

export const isoStringToLocale = (isoString, withTime = true) => {
    const date = new Date(isoString);
    if (date.toString() === 'Invalid Date' || !isoString) {
        return isoString;
    }
    return `${date.toLocaleDateString()}${withTime ? ` ${moment(date).format('H:mm')}` : ''}`;
};

export const isoStringToLocaleIso = (isoString) => {
    const date = new Date(isoString);
    if (date.toString() === 'Invalid Date' || !isoString) {
        return isoString;
    }
    return new Date(`${date.toString().split('GMT')[0]} UTC`).toISOString().split('.')[0];
};