import moment from 'moment';
import { isTimeBetween } from '@/utils/dateTimeHelper';

// export const meetingFormMetadata = (duration, timeslot) => (duration && timeslot ? [
//     {
//         key: 'start',
//         type: 'timepicker',
//         fieldName: 'Start',
//         required: true,
//         minuteStep: 30,
//         extraRules: [
//             {
//                 validator: (rule, value) => isTimeBetween(
//                     moment(timeslot.start).format('HH:mm'),
//                     moment(timeslot.end).subtract(duration, 'minutes').format('HH:mm'),
//                     moment(value).format('HH:mm'),
//                 ),
//                 message: `The meeting should be between (${moment(timeslot.start).format('HH:mm')} - ${moment(timeslot.end).format('HH:mm')})`,
//             },
//         ],
//     },
// ] : []);

export const meetingFormMetadata = [
    {
        key: 'start',
        type: 'timepicker',
        fieldName: 'Start',
        required: true,
        minuteStep: 30,
    },
];