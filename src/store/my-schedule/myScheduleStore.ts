/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export interface BaseDataStore {
    imgSrc: string;
    imgAlt: string;
    name: string;
}

interface ServiceDataStore {
    serviceID: string;
    serviceType: string;
    serviceIntroduction: string;
    startDate: number;
    endDate: number;
}

export const useRoleTypeStore = create<{renderRole: 'mentor' | 'mentee'}>()(
    immer(
        devtools(set => ({
            renderRole: 'mentee',
        })),
    ),
);

export interface MentorDataStore {
    mentorID: string;
    jobTitle: string;
    location: string;
}

export type MentorDataListStore = MentorDataStore & BaseDataStore & ServiceDataStore;
export const useMentorDataListStore = create<Record<MentorDataStore['mentorID'], MentorDataListStore>>()(
    immer(
        devtools(set => ({
            1: {
                mentorID: '1',
                name: 'lalala',
                imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                imgAlt: 'lulululalala',
                jobTitle: 'fjdsioafjdsiof fsdajfoidsjaioj@jfoidsjifojs',
                location: 'Toronto',
                serviceID: '1',
                serviceType: 'lililalalala',
                serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                startDate: Date.now(),
                endDate: Date.now() + 3600000,
            },
        })),
    ),
);

export interface MenteeDataStore {
    menteeID: string;
    school: string;
    degree: string;
    industry: string;
}

export type MenteeDataListStore = MenteeDataStore & BaseDataStore & ServiceDataStore;
export const useMenteeDataListStore = create<Record<MenteeDataStore['menteeID'], MenteeDataListStore>>()(
    immer(
        devtools(set => (
            {
                1: {
                    menteeID: '1',
                    name: 'lilili',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    serviceType: 'lililalalala',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
            }
        )),
    ),
);

export const useCorrespondingDataStoreByRole = () => {
    const dataListStoreMapByRole = {
        mentor: useMentorDataListStore,
        mentee: useMenteeDataListStore,
    };
    return dataListStoreMapByRole[useRoleTypeStore.getState().renderRole]();
};

export function isMentorDataListStore(
    dataListStore: MenteeDataListStore | MentorDataListStore,
): dataListStore is MentorDataListStore {
    return (dataListStore as MentorDataListStore).mentorID === undefined;
}

export const initializationPastScheduleContent = () => {
    const initializationMap = {
        mentor: () => {
            const mentorList = [
                {
                    mentorID: '1',
                    name: 'lalala',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    jobTitle: 'fjdsioafjdsiof fsdajfoidsjaioj@jfoidsjifojs',
                    location: 'Toronto',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
                {
                    mentorID: '2',
                    name: 'lilili',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    jobTitle: 'fjdsioafjdsiof fsdasjaioj@jfoidsj',
                    location: 'Vancouver',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
            ];

            useMentorDataListStore.setState(state => ({
                ...mentorList.reduce<Record<MentorDataStore['mentorID'], MentorDataListStore>>((prevObj, currMentor) => {
                    const {
                        mentorID = '2',
                        name = 'lilili',
                        imgSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                        imgAlt = 'lulululalala',
                        jobTitle = 'fjdsioafjdsiof fsdasjaioj@jfoidsj',
                        location = 'Vancouver',
                        serviceID = '1',
                        serviceType = 'lililalalala',
                        serviceIntroduction = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                        startDate = Date.now(),
                        endDate = Date.now() + 3600000,
                    } = currMentor;

                    return {
                        ...prevObj,
                        [mentorID]: {
                            mentorID,
                            name,
                            imgSrc,
                            imgAlt,
                            jobTitle,
                            location,
                            serviceID,
                            serviceType,
                            serviceIntroduction,
                            startDate,
                            endDate,
                        },
                    };
                }, {}),
            }));
            // console.log('past-mentor');
        },
        mentee: () => {
            const menteeList = [
                {
                    menteeID: '1',
                    name: 'lilili',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    serviceType: 'lililalalala',
                    startDate: Date.now() - 7200000,
                    endDate: Date.now() - 3600000,
                },
                {
                    menteeID: '2',
                    name: 'xixixi',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    serviceType: 'lililalalala',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
                {
                    menteeID: '3',
                    name: 'lululu',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
                {
                    menteeID: '4',
                    name: 'lululu1',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
            ];

            useMenteeDataListStore.setState(state => ({
                ...menteeList.reduce<Record<MenteeDataStore['menteeID'], MenteeDataListStore>>((prevObj, currMentor) => {
                    const {
                        menteeID = '1',
                        name = 'lilili',
                        imgSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                        imgAlt = 'lulululalala',
                        school = 'fsdafds',
                        degree = 'fdasfsdaf',
                        industry = 'fsdafsdaf alalalal',
                        serviceID = '1',
                        serviceIntroduction = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                        serviceType = 'lililalalala',
                        startDate = Date.now(),
                        endDate = Date.now() + 3600000,
                    } = currMentor;

                    return {
                        ...prevObj,
                        [menteeID]: {
                            menteeID,
                            name,
                            imgSrc,
                            imgAlt,
                            school,
                            degree,
                            industry,
                            serviceID,
                            serviceIntroduction,
                            serviceType,
                            startDate,
                            endDate,
                        },
                    };
                }, {}),
            }));

            // console.log('past-mentee');
        },
    };

    initializationMap[useRoleTypeStore.getState().renderRole]();
};

export const initializationUpcomingScheduleContent = () => {
    const initializationMap = {
        mentor: () => {
            const mentorList = [
                {
                    mentorID: '1',
                    name: 'lalala',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    jobTitle: 'fjdsioafjdsiof fsdajfoidsjaioj@jfoidsjifojs',
                    location: 'Toronto',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
                {
                    mentorID: '2',
                    name: 'lilili',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    jobTitle: 'fjdsioafjdsiof fsdasjaioj@jfoidsj',
                    location: 'Vancouver',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
            ];

            useMentorDataListStore.setState(state => ({
                ...mentorList.reduce<Record<MentorDataStore['mentorID'], MentorDataListStore>>((prevObj, currMentor) => {
                    const {
                        mentorID = '2',
                        name = 'lilili',
                        imgSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                        imgAlt = 'lulululalala',
                        jobTitle = 'fjdsioafjdsiof fsdasjaioj@jfoidsj',
                        location = 'Vancouver',
                        serviceID = '1',
                        serviceType = 'lililalalala',
                        serviceIntroduction = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                        startDate = Date.now(),
                        endDate = Date.now() + 3600000,
                    } = currMentor;

                    return {
                        ...prevObj,
                        [mentorID]: {
                            mentorID,
                            name,
                            imgSrc,
                            imgAlt,
                            jobTitle,
                            location,
                            serviceID,
                            serviceType,
                            serviceIntroduction,
                            startDate: Date.now(),
                            endDate: Date.now() + 3600000,
                        },
                    };
                }, {}),
            }));

            // console.log('upcoming-mentor');
        },
        mentee: () => {
            const menteeList = [
                {
                    menteeID: '1',
                    name: 'lala666',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    serviceType: 'lililalalala',
                    startDate: Date.now() + 1000000,
                    endDate: Date.now() + 4600000,
                },
                {
                    menteeID: '2',
                    name: 'xixixi',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    serviceType: 'lililalalala',
                    startDate: Date.now() - 7200000,
                    endDate: Date.now() + 1000000,
                },
                {
                    menteeID: '3',
                    name: 'lululu',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now() + 100000,
                    endDate: Date.now() + 500000,
                },
                {
                    menteeID: '4',
                    name: 'lululu1',
                    imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                    imgAlt: 'lulululalala',
                    school: 'fsdafds',
                    degree: 'fdasfsdaf',
                    industry: 'fsdafsdaf alalalal',
                    serviceID: '1',
                    serviceType: 'lililalalala',
                    serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                    startDate: Date.now(),
                    endDate: Date.now() + 3600000,
                },
            ];

            useMenteeDataListStore.setState(() => ({
                ...menteeList.reduce<Record<MenteeDataStore['menteeID'], MenteeDataListStore>>((prevObj, currMentor) => {
                    const {
                        menteeID = '1',
                        name = 'lilili1111111',
                        imgSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                        imgAlt = 'lulululalala',
                        school = 'fsdafds',
                        degree = 'fdasfsdaf',
                        industry = 'fsdafsdaf alalalal',
                        serviceID = '1',
                        serviceIntroduction = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                        serviceType = 'lililalalala',
                        startDate = Date.now(),
                        endDate = Date.now() + 3600000,
                    } = currMentor;

                    return {
                        ...prevObj,
                        [menteeID]: {
                            menteeID,
                            name,
                            imgSrc,
                            imgAlt,
                            school,
                            degree,
                            industry,
                            serviceID,
                            serviceIntroduction,
                            serviceType,
                            startDate,
                            endDate,
                        },
                    };
                }, {}),
            }));
            // console.log('upcoming-mentee');
        },
    };

    initializationMap[useRoleTypeStore.getState().renderRole]();
};



