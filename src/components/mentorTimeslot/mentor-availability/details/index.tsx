import { useEffect, useState } from 'react';
import FormBuilder from '@/components/formBuilder';
import { createEntitySelf, updateEntitySelf, getEntitySelf } from '@/api/models/generalEntity';
import { Skeleton, Toast } from '@douyinfe/semi-ui';
import useCurrentUserStore from '@/store/currentUserStore';
import { availabilityFormMetadata } from '@/components/mentorTimeslot/mentor-availability/details/availability.form';

const MentorAvailabilityDetails = ({ id, afterSave }) => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const [ saving, setSaving ] = useState(false);
    const [ loading, setLoading ] = useState(true);
    const [ initEntity, setInitEntity ] = useState<any>(undefined);

    useEffect(() => {
        const numId = parseInt(id || '-1');
        if (numId > 0 && currentUser && currentUser.id > 0) {
            setLoading(true);
            getEntitySelf('Availability', numId)().send().then((result) => {
                setInitEntity(result);
                setLoading(false);
            });
        } else if (currentUser && currentUser.id > 0) {
            setLoading(false);
        }
    }, [ id, currentUser ]);

    const handleSubmit = (values: any) => {
        setSaving(true);
        values.mentorId = currentUser?.mentorId;
        values.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const ifNew = !values.id || values.id <= 0;
        const request = ifNew
            ? createEntitySelf('Availability')(values)
            : updateEntitySelf('Availability')(values);
        request.send().then(() => {
            Toast.success('Availability Saved Successfully!');
            setSaving(false);
            if (afterSave) {
                afterSave();
            }
        });
    };

    const placeholder = (
        <div>
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
        </div>
    );

    return (
        <div className='content-container'>
            <Skeleton placeholder={placeholder} loading={loading} active>
                <FormBuilder
                    fieldConfigs={availabilityFormMetadata(currentUser)}
                    initEntity={initEntity}
                    handleSubmit={handleSubmit}
                    saving={saving}
                />
            </Skeleton>
        </div>
    );
};

export default MentorAvailabilityDetails;
