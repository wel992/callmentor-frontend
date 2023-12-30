/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import {
    useRoleInfoStore as useRoleStoreFromScheduleStore,
    useMenteeDataListStore as useMenteeDataListStoreFromScheduleStore,
    useMentorDataListStore as useMentorDataListStoreFromScheduleStore,
} from '@/store/my-schedule/myScheduleStore';
import type { BaseDataStore, MenteeDataStore, MentorDataStore } from '@/store/my-schedule/myScheduleStore';

export const useRoleTypeStore = useRoleStoreFromScheduleStore;

interface ServiceDataStore {
    serviceID: string;
    serviceType: string;
    serviceIntroduction: string;
    startDate: number;
    endDate: number;
}

export const useServiceDataStore = create<ServiceDataStore>()(
    immer(
        devtools(set => ({
            serviceID: '1',
            serviceType: 'lililalalala',
            serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
            startDate: Date.now(),
            endDate: Date.now() + 3600000,
        })),
    ),
);

export const useMentorDataListStore = create<MentorDataStore & Omit<BaseDataStore, 'orderID'>>()(
    immer(
        devtools(set => (
            {
                mentorID: '1',
                name: 'lalala',
                imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                imgAlt: 'lulululalala',
                jobTitle: 'fjdsioafjdsiof fsdajfoidsjaioj@jfoidsjifojs',
                location: 'Toronto',
            }
        )),
    ),
);

export const useMenteeDataListStore = create<MenteeDataStore & Omit<BaseDataStore, 'orderID'>>()(
    immer(
        devtools(set => (
            {
                menteeID: '1',
                name: 'lilili',
                imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                imgAlt: 'lulululalala',
                school: 'fsdafds',
                degree: 'fdasfsdaf',
                industry: 'fsdafsdaf alalalal',
            }
        )),
    ),
);

export const initialization = async (mentorOrMenteeID: string) => {
    const dataByRoleMap = {
        mentee: () => {
            const {
                serviceID,
                serviceType,
                serviceIntroduction,
                startDate,
                endDate,
                mentorID,
                name,
                imgSrc,
                imgAlt,
                jobTitle,
                location,
            } = useMentorDataListStoreFromScheduleStore.getState()[mentorOrMenteeID];

            useServiceDataStore.setState(state => (
                {
                    serviceID,
                    serviceType,
                    serviceIntroduction,
                    startDate,
                    endDate,
                }
            ));

            useMentorDataListStore.setState(state => (
                {
                    mentorID,
                    name,
                    imgSrc,
                    imgAlt,
                    jobTitle,
                    location,
                }
            ));
        },
        mentor: () => {
            const {
                serviceID,
                serviceType,
                serviceIntroduction,
                startDate,
                endDate,
                menteeID,
                name,
                imgSrc,
                imgAlt,
                school,
                degree,
                industry,
            } = useMenteeDataListStoreFromScheduleStore.getState()[mentorOrMenteeID];

            useServiceDataStore.setState(state => (
                {
                    serviceID,
                    serviceType,
                    serviceIntroduction,
                    startDate,
                    endDate,
                }
            ));

            useMenteeDataListStore.setState(state => (
                {
                    menteeID,
                    name,
                    imgSrc,
                    imgAlt,
                    school,
                    degree,
                    industry,
                }
            ));
        },
    };

    dataByRoleMap[useRoleTypeStore.getState().renderRoleForNow]();
};
