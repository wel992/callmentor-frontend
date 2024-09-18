import moment from 'moment';

export const isoStringToLocale = (isoString, withTime = true) => {
    const date = new Date(isoString);
    if (date.toString() === 'Invalid Date' || !isoString) {
        return isoString;
    }
    return `${date.toLocaleDateString()}${withTime ? ` ${moment(date).format('H:mm')}` : ''}`;
};

export const isoStringToLocaleTime = (isoString) => {
    const date = new Date(isoString);
    if (date.toString() === 'Invalid Date' || !isoString) {
        return isoString;
    }
    return moment(date).format('H:mm');
};

export const isoStringToLocaleIso = (isoString) => {
    const date = new Date(isoString);
    if (date.toString() === 'Invalid Date' || !isoString) {
        return isoString;
    }
    return new Date(`${date.toString().split('GMT')[0]} UTC`).toISOString().split('.')[0];
};

export const isTimeBetween = (aStartTime, anEndTime, aCurrTime) => {
    // you may pass in aCurrTime or use the *actual* current time
    let currentTime = !aCurrTime ? moment() : moment(aCurrTime, 'HH:mm');
    let startTime = moment(aStartTime, 'HH:mm');
    let endTime = moment(anEndTime, 'HH:mm');

    if (startTime.hour() >= 12 && endTime.hour() <= 12) {
        endTime.add(1, 'days'); // handle spanning days
    }

    let isBetween = currentTime.isBetween(startTime, endTime, undefined, '[]');

    return isBetween;
};

export const displayMonthYear = (isoString) => {
    const date = moment(isoString);
    return date.format('MMM YYYY');
}