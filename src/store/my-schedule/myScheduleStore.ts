/* eslint-disable @typescript-eslint/no-unused-vars */
import { MeetingDataOfMentee, MeetingDataOfMentor, fetchMeetingByMenteeID, fetchMeetingByMentorID } from '@/api/models/my-schedule';
import { Toast } from '@douyinfe/semi-ui';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export interface RoleInfoStore {
    renderRoleForNow: 'mentor' | 'mentee';
    roleID: number | null;
}
export const useRoleInfoStore = create<RoleInfoStore>()(
    immer(
        devtools(set => ({
            renderRoleForNow: 'mentee',
            roleID: null,
        })),
    ),
);

export const setRenderRole = (renderRole: 'mentor' | 'mentee') => {
    useRoleInfoStore.setState((state) => { state.renderRoleForNow = renderRole; });
    // [ 'mentor', 'mentee' ].includes(renderRole)
    //     ? useRoleInfoStore.setState((state) => { state.renderRoleForNow = renderRole; })
    //     : Toast.error('Invalid Render Role!');
};

export const setRoleID = (id: string) => {
    const parsedID = parseInt(id, 10);
    Number.isInteger(parsedID)
        ? useRoleInfoStore.setState((state) => {
            state.roleID = parsedID;
        })
        : Toast.error('Invalid Role ID!');
};


export interface BaseDataStore {
    imgSrc: string;
    imgAlt: string;
    name: string;
    orderID: string;
}

interface ServiceDataStore {
    serviceID: string;
    serviceType: string;
    serviceIntroduction: string;
    startDate: number;
    endDate: number;
}

export interface MentorDataStore {
    mentorID: string;
    jobTitle: string;
    location: string;
}
export type MentorDataListStore = MentorDataStore & BaseDataStore & ServiceDataStore;
export const useMentorDataListStore = create<Record<MentorDataStore['mentorID'], MentorDataListStore>>()(
    immer(
        devtools(set => ({})),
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
        devtools(set => ({})),
    ),
);



export const initializationPastScheduleContent = () => {
    const initializationMap = {
        mentor: async (menteeID: number) => {
            useMenteeDataListStore.setState(() => ({}), true);

            let menteeList = [] as MeetingDataOfMentee[];
            try {
                const { data = [] } = await fetchMeetingByMenteeID([menteeID]);
                menteeList = data;
            } catch (error) {
                Toast.error('Fetch Data Error !!!');
            }

            initializeMenteeData(menteeList);
        },
        mentee: async (mentorID: number) => {
            useMentorDataListStore.setState(() => ({}), true);

            let mentorList = [] as MeetingDataOfMentor[];
            try {
                const { data = [] } = await fetchMeetingByMentorID([mentorID]);
                mentorList = data;
            } catch (error) {
                Toast.error('Fetch Data Error !!!');
            }

            initializeMentorData(mentorList);
        },
    };

    const { roleID, renderRoleForNow } = useRoleInfoStore.getState();
    if (roleID === null) return;
    initializationMap[renderRoleForNow](roleID);
};

export const initializationUpcomingScheduleContent = () => {
    const initializationMap = {
        mentor: async (menteeID: number) => {
            useMenteeDataListStore.setState(() => ({}), true);

            let menteeList = [] as MeetingDataOfMentee[];
            try {
                const { data = [] } = await fetchMeetingByMenteeID([menteeID]);
                menteeList = data;
            } catch (error) {
                Toast.error('Fetch Data Error !!!');
            }

            initializeMenteeData(menteeList);
        },
        mentee: async (mentorID: number) => {
            useMentorDataListStore.setState(() => ({}), true);

            let mentorList = [] as MeetingDataOfMentor[];
            try {
                const { data = [] } = await fetchMeetingByMentorID([mentorID]);
                mentorList = data;
            } catch (error) {
                Toast.error('Fetch Data Error !!!');
            }

            initializeMentorData(mentorList);
        },
    };

    const { roleID, renderRoleForNow } = useRoleInfoStore.getState();
    if (roleID === null) return;
    initializationMap[renderRoleForNow](roleID);
};


const initializeMenteeData = (menteeDataList: MeetingDataOfMentee[]) => {
    const transferedData = menteeDataList.reduce<Record<MenteeDataListStore['menteeID'], MenteeDataListStore>>((prevObj, currMentee) => {
        const {
            menteeID = '3',
            firstName = 'lilili1111111',
            lastName = 'lilili1111111',
            avatarSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
            avatarAlt = 'lulululalala',
            school = 'fsdafds',
            degree = 'fdasfsdaf',
            industry = 'fsdafsdaf alalalal',
            serviceID = 1,
            serviceType = 'lililalalala',
            serviceIntroduction = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
            meetingStartDate = Date.now(),
            meetingEndDate = Date.now(),
            orderID = '1',
        } = currMentee;

        return {
            ...prevObj,
            [menteeID]: {
                menteeID: menteeID.toString(),
                name: `${firstName} ${lastName}`,
                imgSrc: avatarSrc,
                imgAlt: avatarAlt,
                school,
                degree,
                industry,
                serviceID: serviceID.toString(),
                serviceIntroduction,
                serviceType,
                startDate: Date.now(),
                endDate: Date.now() + 3600000,
                orderID: orderID.toString(),
            },
        };
    }, {});

    useMenteeDataListStore.setState(state => ({ ...transferedData }));
};


const initializeMentorData = (mentorDataList: MeetingDataOfMentor[]) => {
    const transferedData = mentorDataList.reduce<Record<MentorDataListStore['mentorID'], MentorDataListStore>>((prevObj, currMentor) => {
        const {
            mentorID = -1,
            firstName = 'lilili1111111',
            lastName = 'lilili1111111',
            avatarSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
            avatarAlt = 'lulululalala',
            // company = 'apple',
            jobTitle = 'fjdsioafjdsiof fsdasjaioj@jfoidsj',
            location = 'Vancouver',
            // entryDate = Date.now(),
            // meetingID = '-1',
            // meetingStatus = 'Upcoming',
            // meetingUrl = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
            industry = 'fsdafsdaf alalalal',
            // orderID = '-1',
            // prepareMeetingComment = 'jfodsijfiaosd',
            // serviceDuration = 2,
            serviceID = -1,
            serviceIntroduction = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, enim a sed nesciunt blanditiis, aliquam numquam voluptatum ut voluptatibus laborum, quis ipsum. Temporibus in ullam delectus blanditiis excepturi quia, quos fugiat odio quam laborum consequuntur expedita corporis neque modi laboriosam a reiciendis sit, tempore placeat sed incidunt corrupti. Recusandae dignissimos rerum corporis asperiores commodi doloribus aspernatur quia sint libero et, odit, sequi at provident magni error omnis ducimus excepturi eius illum, autem adipisci? Inventore laboriosam esse ex eveniet distinctio reiciendis nulla asperiores ut beatae vel autem voluptatem assumenda rerum corrupti quis illum aut adipisci totam, nisi quae unde dicta exercitationem dolorum?',
            serviceType = 'a serviceType',
            meetingStartDate = Date.now(),
            meetingEndDate = Date.now(),
            orderID = '1',
        } = currMentor;

        return {
            ...prevObj,
            [mentorID]: {
                mentorID: mentorID.toString(),
                name: `${firstName} ${lastName}`,
                imgSrc: avatarSrc,
                imgAlt: avatarAlt,
                // company,
                jobTitle,
                location,
                // entryDate,
                industry,
                serviceID,
                serviceIntroduction,
                serviceType,
                startDate: Date.now(),
                endDate: Date.now() + 3600000,
                orderID: orderID.toString(),
            },
        };
    }, {});

    useMentorDataListStore.setState(() => ({ ...transferedData }), true);
};


// ------------------------------------------------------------------------------------------------------------------


// export const useCorrespondingDataStoreByRole = () => {
//     const dataListStoreMapByRole = {
//         mentor: useMentorDataListStore,
//         mentee: useMenteeDataListStore,
//     };
//     return dataListStoreMapByRole[useRoleTypeStore.getState().renderRoleForNow]();
// };

// export function isMentorDataListStore(
//     dataListStore: MenteeDataListStore | MentorDataListStore,
// ): dataListStore is MentorDataListStore {
//     return (dataListStore as MentorDataListStore).mentorID === undefined;
// }