import MentorService from '@/components/mentorService';
import useCurrentUserStore from '@/store/currentUserStore';
import { Space, Typography } from '@douyinfe/semi-ui';

const MentorServices = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { Title } = Typography;

    return (
        <Space vertical align='start' className='w-100'>
            <Title heading={3}>My Services and Timeslots</Title>
            <MentorService mentorId={currentUser?.mentorId} editable />
        </Space>
    );
};

export default MentorServices;