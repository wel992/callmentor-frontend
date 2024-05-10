// import ZoomMtgEmbedded from '@zoom/meetingsdk/embedded';
import { ZoomMtg } from '@zoom/meetingsdk';
import { zoomInit } from '@/api/models/meeting';
import { useEffect } from 'react';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getEntity, getEntitySelf } from '@/api/models/generalEntity';
import { useBeforeunload } from 'react-beforeunload';
import { Notification } from '@douyinfe/semi-ui';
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
            const meeting = await getEntity('Meeting', numId)().send();
            ZoomMtg.preLoadWasm();
            ZoomMtg.prepareWebSDK();
            // useZoomMeetingStore.setState((state) => {
            //     state.zoomClient = client;
            // });
            const { meetingNumber, password } = meeting.zoomMeeting;
            const { signature, zak } = await zoomInit({
                meetingNumber,
                role: 1,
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

                            // const attendees = client.getAttendeeslist();
                            // if (attendees.length > 1) {
                            //     console.log('start recording!');
                            //     client.record('start');
                            // }
                            const delay = moment(meeting.end).subtract(5, 'minutes').toDate().getTime() - new Date().getTime();
                            console.log('delay', delay);
                            setTimeout(() => {
                                Notification.warning({
                                    title: '5 mins left!',
                                    content: '',
                                    duration: 10,
                                });
                            }, delay);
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