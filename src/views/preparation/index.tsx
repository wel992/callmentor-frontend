import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import useCurrentUserStore from '@/store/currentUserStore';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import usePreparationStore from '@/store/preparationStore';
// import GoogleDriveFolder from '@/components/googleDriveFolder';
import { Tabs, TabPane, Toast } from '@douyinfe/semi-ui';
import FormBuilder from '@/components/formBuilder';
import { Meeting } from '@/models/meeting';

const Preparation = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { meeting, formMetadata, saving } = usePreparationStore();
    const { id } = useParams();

    useEffect(() => {
        init();
    }, [ currentUser, id ]);

    const init = async () => {
        const numId = parseInt(id || '-1');
        if (currentUser && currentUser.id > 0 && numId > 0) {
            const meetingResult = await getEntitySelf('Meeting', numId)().send();
            usePreparationStore.setState((state) => {
                state.meeting = meetingResult;
                state.formMetadata = [{
                    key: 'preMeetingComment',
                    type: 'textarea',
                    fieldName: 'Pre Meeting Comment',
                    required: false,
                    disabled: currentUser.mentorId,
                }];
            });
        }
    };

    const handleSubmit = currentUser?.menteeId ? (values) => {
        usePreparationStore.setState((state) => {
            state.saving = true;
        });
        updateEntitySelf('Meeting')({ id: values.id, preMeetingComment: values.preMeetingComment }).send().then((result) => {
            usePreparationStore.setState((state) => {
                state.saving = false;
            });
            Toast.success('Pre Meeting Comment Saved!');
        });
    } : undefined;

    return (
        <Tabs type='line' tabPosition='left' style={{ height: '100vh' }} keepDOM={false}>
            <TabPane tab='Comment' itemKey='1'>
                <FormBuilder
                    fieldConfigs={formMetadata}
                    initEntity={meeting}
                    handleSubmit={handleSubmit}
                    saving={saving}
                />
            </TabPane>
            <TabPane tab='Shared Files' itemKey='2'>
                {/* <GoogleDriveFolder folderId={meeting?.googleDriveFolderId} meetingId={meeting?.id} /> */}
            </TabPane>
            <TabPane tab='Record' itemKey='3'>
                Records
            </TabPane>
        </Tabs>

    );
};

export default Preparation;