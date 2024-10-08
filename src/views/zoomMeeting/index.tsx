// import ZoomMtgEmbedded from '@zoom/meetingsdk/embedded';
import { ZoomMtg } from '@zoom/meetingsdk';
import { zoomInit } from '@/api/models/meeting';
import { useEffect } from 'react';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getEntitySelf } from '@/api/models/generalEntity';
import { useBeforeunload } from 'react-beforeunload';
import { Notification, Toast } from '@douyinfe/semi-ui';
import moment from 'moment';

const ZoomMeeting = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { id } = useParams();

    useBeforeunload(event => ZoomMtg.leaveMeeting({}));

    useEffect(() => {
        init();
    }, [ currentUser, id ]);

    const init = async () => {
        const numId = parseInt(id || '-1');
        if (currentUser && currentUser.id > 0 && numId > 0) {
            const meeting = await getEntitySelf('Meeting', numId)().send();
            ZoomMtg.preLoadWasm();
            ZoomMtg.prepareWebSDK();
            const { meetingNumber, password } = meeting.zoomMeeting;
            const { signature, zak } = await zoomInit({
                meetingNumber,
                role: currentUser.mentorId ? 1 : 0,
            }).send();
            ZoomMtg.init({
                leaveUrl: '/',
                patchJsMedia: true,
                success: (success) => {
                    ZoomMtg.join({
                        signature: signature,
                        sdkKey: import.meta.env.VITE_APP_ZOOM_CLIENT_ID,
                        meetingNumber,
                        passWord: password,
                        userName: `${currentUser.firstName} ${currentUser.lastName}`,
                        zak: zak,
                        success: (success) => {
                            console.log('joined successfully');

                            // disable invite
                            ZoomMtg.showInviteFunction({
                                show: false,
                            });

                            // start recording if host
                            ZoomMtg.showRecordFunction({
                                show: false,
                            });
                            // if (currentUser.mentorId) {
                            //     ZoomMtg.record({
                            //         record: true,
                            //     });
                            // }

                            // const attendees = client.getAttendeeslist();
                            // if (attendees.length > 1) {
                            //     console.log('start recording!');
                            //     client.record('start');
                            // }
                            // const delay = moment(meeting.end).subtract(5, 'minutes').toDate().getTime() - new Date().getTime();
                            // console.log('delay', delay);
                            // setTimeout(() => {
                            //     Notification.warning({
                            //         title: '5 mins left!',
                            //         content: '',
                            //         duration: 10,
                            //     });
                            // }, delay);
                        },
                        error: error => console.log(error),
                    });
                },
                error: error => console.log(error),
            });
        }
    };

    return (
        <div>Loading...</div>
    );
};

export default ZoomMeeting;