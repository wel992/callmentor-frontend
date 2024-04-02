import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEntitySelf } from '@/api/models/generalEntity';
import { Meeting } from '@/models/meeting';
import useCurrentUserStore from '@/store/currentUserStore';
import MeetingCard from '@/components/meeting-card';
import MenteeCard from '@/components/mentee-card/MenteeCard';
import MentorCard from '@/components/mentor-card/MentorCard';
import { menteeToMenteeCardData } from '@/store/components/menteeCardStore';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import { Space } from '@douyinfe/semi-ui';
import Order from '@/components/order';

const MeetingDetails = () => {
    const { id } = useParams();
    const [ meeting, setMeeting ] = useState<Meeting | undefined>(undefined);
    const currentUser = useCurrentUserStore(state => state.currentUser);

    useEffect(() => {
        const numId = parseInt(id || '-1');
        if (numId > 0) {
            getEntitySelf('Meeting', numId)().send().then((meeting) => {
                setMeeting(meeting);
            });
        }
    }, [id]);

    return (
        <div className='content-container'>
            {/* <Space vertical align='start' className='w-100'>
                {currentUser && currentUser.menteeId ? (
                    <MentorCard {...mentorToMentorCardData(meeting?.mentor, true)} />
                ) : undefined}
                {currentUser && currentUser.mentorId ? (
                    <MenteeCard {...menteeToMenteeCardData(meeting?.mentee, true)} />
                ) : undefined}
                <MeetingCard meeting={meeting} showServiceDetails />
                {currentUser && currentUser.menteeId ? (
                    <Order orderId={meeting?.orderId} />
                ) : undefined}
            </Space> */}
        </div>
    );
};

export default MeetingDetails;