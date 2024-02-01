import { getEntitySelf } from '@/api/models/generalEntity';
import useCurrentUserStore from '@/store/currentUserStore';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import usePreparationStore from '@/store/preparationStore';
import { listFilesInGoogleDriveFolder } from '@/api/models/meeting';

const Preparation = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { meeting } = usePreparationStore();
    const { id } = useParams();

    useEffect(() => {
        init();
    }, [ currentUser, id ]);

    const init = async () => {
        const numId = parseInt(id || '-1');
        if (currentUser && currentUser.id > 0 && numId > 0) {
            const meetingResult = await getEntitySelf('Meeting', numId)().send();
            const googleDriveFilesResult = await
            listFilesInGoogleDriveFolder(meetingResult.googleDriveFolderId)()
                .send();
            usePreparationStore.setState((state) => {
                state.meeting = meetingResult;
                state.googleDriveFiles = googleDriveFilesResult;
            });
            console.log(meetingResult, googleDriveFilesResult);
        }
    };
    return <></>;
};

export default Preparation;