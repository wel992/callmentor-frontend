import { getEntityPage } from '@/api/models/generalEntity';
import { getServices } from '@/api/models/service';
import MentorTimeslot from '@/components/mentorTimeslot';
import SingleMentorAvailability from '@/components/mentorTimeslot/singleAvailability';
import useMentorReviewStore, { updateMentorStatus } from '@/store/mentorReviewStore';
import { Button, Skeleton, Space, Toast } from '@douyinfe/semi-ui';
import { useState, useEffect } from 'react';

const MentorReviewAvailability = () => {
    const [ defaultServices, setDefaultServices ] = useState<number[]>([]);
    const [ servicesLoading, setServicesLoading ] = useState<boolean>(false);
    const { mentorReview, mentorStatuses, statusChanging } = useMentorReviewStore();
    useEffect(() => {
        setServicesLoading(true);
        getServices().send().then((result) => {
            setDefaultServices(result.filter(service => service.isAvailable).map(service => service.id));
            setServicesLoading(false);
        });
    }, []);

    const next = async () => {
        useMentorReviewStore.setState((state) => {
            state.statusChanging = true;
        });
        const params = {
            'page': 1,
            'limit': 1,
            'filter.mentorId': `$eq:${mentorReview?.mentorId}`,
            'filter.isAvailable': true,
        };
        getEntityPage('Timeslot')(params).send().then((result) => {
            if (result.data.length > 0) {
                updateMentorStatus(mentorReview?.mentorId, 'Connecting Payout', mentorStatuses);
            } else {
                Toast.error('Please add at least one timeslot!');
                useMentorReviewStore.setState((state) => {
                    state.statusChanging = false;
                });
            }
        });
    };

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    const afterAvailabilitySave = () => {
        useMentorReviewStore.setState((state) => {
            state.statusChanging = true;
        });
        updateMentorStatus(mentorReview?.mentorId, 'Connecting Payout', mentorStatuses);
    };

    return (
        <Skeleton placeholder={placeholder} loading={statusChanging || servicesLoading || !mentorReview} className='w-100'>
            {/* <Space vertical className='w-100'>
                <Button
                    theme='solid'
                    type='primary'
                    onClick={next}
                    loading={statusChanging}
                    style={{ marginLeft: 'auto' }}
                >
                Next
                </Button>
                <MentorTimeslot mentorId={mentorReview?.mentorId} openDefault defaultServices={defaultServices} from='review' />
            </Space> */}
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