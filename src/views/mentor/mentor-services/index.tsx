import MentorService from '@/components/mentorService';
import MentorTimeslot from '@/components/mentorTimeslot';
import useCurrentUserStore from '@/store/currentUserStore';
import { Col, Row, Space, Typography } from '@douyinfe/semi-ui';

const MentorServices = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { Title } = Typography;

    return (
        <Space vertical align='start' className='w-100'>
            {/* <Title heading={3}>My Services and Timeslots</Title> */}
            <br></br>
            <br></br>
            <Row className={'w-100'}>
                <Col xs={24} sm={24} md={8} lg={8} xl={8}>
                    <MentorService mentorId={currentUser?.mentorId} />
                </Col>
                <Col xs={24} sm={24} md={16} lg={16} xl={16}>
                    <MentorTimeslot mentorId={currentUser?.mentorId} />
                </Col>
            </Row>
        </Space>
    );
};

export default MentorServices;