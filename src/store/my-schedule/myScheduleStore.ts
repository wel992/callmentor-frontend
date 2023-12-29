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
    date: number;
}

export const useRoleTypeStore = create<{renderRole: 'mentor' | 'mentee'}>()(
    immer(
        devtools(set => ({
            renderRole: 'mentor',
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
                date: Date.now(),
            },
            2: {
                mentorID: '2',
                name: 'lilili',
                imgSrc: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
                imgAlt: 'lulululalala',
                jobTitle: 'fjdsioafjdsiof fsdasjaioj@jfoidsj',
                location: 'Vancouver',
                serviceID: '1',
                serviceType: 'lililalalala',
                serviceIntroduction: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
                date: Date.now(),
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
                    date: Date.now(),
                },
                2: {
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
                    date: Date.now(),
                },
                3: {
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
                    date: Date.now(),
                },
                4: {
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
                    date: Date.now(),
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



