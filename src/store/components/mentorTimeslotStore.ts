import { Timeslot, CombinedTimeslot, TimeslotStep } from '@/models/timeslot';
import moment from 'moment';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface MentorTimeslotStore {
    okToClose: boolean;
}

export const useMentorTimeslotStore = create<MentorTimeslotStore>()(
    immer(
        devtools(set => ({
            okToClose: true,
        })),
    ),
);

export const combineTimeslots = (timeslots: Timeslot[]): CombinedTimeslot[] => {
    timeslots.sort((a, b) =>
        new Date(a.start).getTime() - new Date(b.start).getTime());
    const combinedTimeslots: CombinedTimeslot[] = [];
    let currentCombinedTimeslot: CombinedTimeslot | undefined;
    let currentServices = '';
    for (const timeslot of timeslots) {
        const services = timeslot
            .servicesAccepted.map(s => s.id)
            .sort((a, b) => a - b)
            .join(',');
        if (currentCombinedTimeslot) {
            if (
                new Date(timeslot.start).getTime() === currentCombinedTimeslot.end.getTime() &&
                services === currentServices
            ) {
                // currentCombinedTimeslot.children.push(timeslot);
                currentCombinedTimeslot.end = moment(timeslot.start).add(TimeslotStep, 'minutes').toDate();
            } else {
                combinedTimeslots.push(currentCombinedTimeslot);
                currentCombinedTimeslot = {
                    start: new Date(timeslot.start),
                    end: moment(timeslot.start).add(TimeslotStep, 'minutes').toDate(),
                    servicesAccepted: timeslot.servicesAccepted,
                    // children: [timeslot],
                };
                currentServices = services;
            }
        } else {
            currentCombinedTimeslot = {
                start: new Date(timeslot.start),
                end: moment(timeslot.start).add(TimeslotStep, 'minutes').toDate(),
                servicesAccepted: timeslot.servicesAccepted,
                // children: [timeslot],
            };
            currentServices = services;
        }
    }
    if (currentCombinedTimeslot) combinedTimeslots.push(currentCombinedTimeslot);
    return combinedTimeslots;
};
