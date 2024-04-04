import ZoomMtgEmbedded from '@zoom/meetingsdk/embedded';
import { zoomInit } from '@/api/models/meeting';
import { useEffect } from 'react';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getEntity, getEntitySelf } from '@/api/models/generalEntity';
import { useBeforeunload } from 'react-beforeunload';
import useZoomMeetingStore from '@/store/zoomMeetingStore';
import { Notification } from '@douyinfe/semi-ui';
import moment from 'moment';

const ZoomMeeting = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { status, zoomClient } = useZoomMeetingStore();
    const { id } = useParams();

    useBeforeunload(status === 'done' ? null : event => zoomClient?.leaveMeeting());

    useEffect(() => {
        init();
    }, [ currentUser, id ]);

    const init = async () => {
        const numId = parseInt(id || '-1');
        if (currentUser && currentUser.id > 0 && numId > 0) {
            const meeting = await getEntity('Meeting', numId)().send();
            const client = ZoomMtgEmbedded.createClient();
            useZoomMeetingStore.setState((state) => {
                state.zoomClient = client;
            });
            const { meetingNumber, password } = meeting.zoomMeeting;
            const { signature, zak } = await zoomInit({
                meetingNumber,
                role: 1,
            }).send();
            let meetingSDKElement = document.getElementById('meetingSDKElement');
            client.init({
                zoomAppRoot: meetingSDKElement || undefined,
                language: 'en-US',
                patchJsMedia: true,
                customize: {
                    video: {
                        isResizable: true,
                        viewSizes: {
                            default: {
                                width: 1000,
                                height: 600,
                            },
                            ribbon: {
                                width: 300,
                                height: 700,
                            },
                        },
                    },
                },
            }).then(() => {
                client.join({
                    signature: signature,
                    sdkKey: import.meta.env.VITE_APP_ZOOM_CLIENT_ID,
                    meetingNumber,
                    password: password,
                    userName: `${currentUser.firstName} ${currentUser.lastName}`,
                    zak: zak,
                }).then(() => {
                    console.log('joined successfully');
                    useZoomMeetingStore.setState((state) => {
                        state.status = 'inProgress';
                    });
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
                }).catch((error) => {
                    console.log(error);
                });
            }).catch((error) => {
                console.log(error);
            });
        }
    };

    return (
        <div id='meetingSDKElement' className='w-100 h-100' />
    );
};

export default ZoomMeeting;