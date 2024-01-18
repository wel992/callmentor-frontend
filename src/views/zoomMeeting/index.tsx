import ZoomMtgEmbedded from '@zoom/meetingsdk/embedded';
import { zoomInit } from '@/api/models/meeting';
import { useEffect } from 'react';

const ZoomMeeting = () => {
    useEffect(() => {
        const client = ZoomMtgEmbedded.createClient();
        const meetingNumber = '84052107727';
        zoomInit({
            meetingNumber,
            role: 1,
        }).send().then(({ signature, zak }) => {
            let meetingSDKElement = document.getElementById('meetingSDKElement');
            client.init({
                zoomAppRoot: meetingSDKElement || undefined,
                language: 'en-US',
                patchJsMedia: true,
            }).then(() => {
                client.join({
                    signature: signature,
                    sdkKey: import.meta.env.VITE_APP_ZOOM_CLIENT_ID,
                    meetingNumber,
                    password: '14hnus',
                    userName: 'test',
                    zak: zak,
                }).then(() => {
                    console.log('joined successfully');
                }).catch((error) => {
                    console.log(error);
                });
            }).catch((error) => {
                console.log(error);
            });
        });
    }, []);

    return (
        <>
            <div id='meetingSDKElement' />
        </>
    );
};

export default ZoomMeeting;