/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

export interface Store {
    textToMentor: string;
    mentorId: number;
    menteeId: number;
    meetingInstructions: string[];
    commonQuestion: string[];
}

export const usePrepStore = create<Store>()(
    immer(
        devtools(set => ({
            textToMentor: '',
            mentorId: -1,
            menteeId: -1,
            meetingInstructions: [
                'Dress Code',
                'Meeting Manner',
                'Policy',
            ],
            commonQuestion: [
                'What xxx',
                'Who xxx',
                'When xxx',
                'Where xxx',
            ],
        })),
    ),
);

export const setTextToMentor = (value: string) => {
    usePrepStore.setState((state) => {
        state.textToMentor = value;
    });
};