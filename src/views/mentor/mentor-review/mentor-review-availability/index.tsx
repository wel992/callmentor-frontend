import { getServices } from '@/api/models/service';
import SingleMentorAvailability from '@/components/mentorTimeslot/singleAvailability';
import useMentorReviewStore, { updateMentorStatus } from '@/store/mentorReviewStore';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';
import { Skeleton } from '@douyinfe/semi-ui';
import { useState, useEffect } from 'react';

const MentorReviewAvailability = () => {
    const [ defaultServices, setDefaultServices ] = useState<number[]>([]);
    const [ servicesLoading, setServicesLoading ] = useState<boolean>(false);
    const { mentorReview } = useMentorReviewStore();
    const { statusChanging } = useRegistrationPanelStore();
    useEffect(() => {
        useRegistrationPanelStore.setState((state) => {
            state.subSteps = [];
        });
        setServicesLoading(true);
        getServices().send().then((result) => {
            setDefaultServices(result.filter(service => service.isAvailable).map(service => service.id));
            setServicesLoading(false);
        });
    }, []);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    const afterAvailabilitySave = () => {
        updateMentorStatus(mentorReview?.mentorId, 'Linking Payout');
    };

    return (
        <Skeleton placeholder={placeholder} loading={statusChanging || servicesLoading || !mentorReview} className='w-100 h-100'>
            <SingleMentorAvailability
                mentorId={mentorReview?.mentorId}
                defaultServices={defaultServices}
                afterSave={afterAvailabilitySave}
                needConfirm={false}
                from='review'
            />
        </Skeleton>
    );
};

export default MentorReviewAvailability;