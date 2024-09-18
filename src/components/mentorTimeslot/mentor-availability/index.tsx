import { useState } from 'react';
import { Space, Button, Toast, Card, Modal, Typography } from '@douyinfe/semi-ui';
import { deleteEntitySelf, getEntitySelfPage } from '@/api/models/generalEntity';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { isoStringToLocaleTime } from '@/utils/dateTimeHelper';
import MentorAvailabilityDetails from '@/components/mentorTimeslot/mentor-availability/details';
import { updateTimeRangeWithAvailability } from '@/api/models/service';

const MentorAvailability = ({ afterPublish }) => {
    const { Text } = Typography;

    const [ scrollParentRef, setScrollParentRef ] = useState<HTMLElement | undefined>(undefined);
    const [ modalVisible, setModalVisible ] = useState<boolean>(false);
    const [ availabilityIdSelected, setAvailabilityIdSelected ] = useState<number>(-1);
    const [ publishing, setPublishing ] = useState<boolean>(false);

    const getMentorAvailabilityPageConst = (page = 1) => {
        return getEntitySelfPage('Availability')({
            page: page,
            limit: 10,
            // 'filter.mentorId': '$in:$currentUserId'
        }).send().then((res) => {
            // console.log('Fetched Data: ', res.data);
            return res;
        });
    };

    const [ getMentorAvailabilityPage, setGetMentorAvailabilityPage ] = useState(() => getMentorAvailabilityPageConst);

    const deleteFunc = (id: number) => {
        return deleteEntitySelf('Availability', id)()
            .send()
            .then(() => {
                setGetMentorAvailabilityPage(() => getMentorAvailabilityPageConst);
                Toast.success('Deleted Successfully!');
            });
    };

    const publishAvailability = () => {
        setPublishing(true);
        updateTimeRangeWithAvailability({}).send().then(() => {
            Toast.success('Availability Published Successfully!');
            if (afterPublish) {
                afterPublish();
            }
        }).finally(() => {
            setPublishing(false);
        });
    };

    const publish = () => {
        Modal.confirm({
            title: 'Initializing Timeslots',
            content: (
                <Space vertical align='start'>
                    <Text>
                            We will remove all the current timeslots and create initial timeslots for the next 4 weeks based on your availability. Is this OK?
                    </Text>
                </Space>
            ),
            onOk: publishAvailability,
            okText: 'OK',
            cancelText: 'Cancel',
        });
    };

    const renderAvailability = (availability) => {
        return (
            <div
                className='w-100'
                onClick={() => {
                    setAvailabilityIdSelected(availability.id);
                    setModalVisible(true);
                }}
            >
                <Card className='w-100'>
                    <Space vertical align='start'>
                        <Space align='start'>
                            <div>
                                <b>Start:</b> {isoStringToLocaleTime(availability.start)}
                            </div>
                            <div>
                                <b>End:</b> {isoStringToLocaleTime(availability.end)}
                            </div>
                        </Space>
                        <div>
                            <b>Days of Week:</b> {availability.daysOfWeek.map(d => d.name).join(', ')}
                        </div>
                        <div>
                            <b>Services:</b> {availability.servicesAccepted.map(s => s.serviceType.name).join(', ')}
                        </div>
                    </Space>
                </Card>
            </div>
        );
    };

    const afterSave = () => {
        setModalVisible(false);
        setGetMentorAvailabilityPage(() => getMentorAvailabilityPageConst);
    };

    return (
        <Space vertical className='w-100' align='start'>
            <div className='content-container'>
                <Space align='start' className='w-100'>
                    <Button
                        type='primary'
                        onClick={() => {
                            setAvailabilityIdSelected(-1);
                            setModalVisible(true);
                        }}
                    >
                    Add New Availability
                    </Button>
                    <Button type='primary' onClick={publish} loading={publishing}>
                    Publish Availability
                    </Button>
                </Space>
            </div>
            <br />
            <br />
            <div
                className='content-container'
                style={{ height: '65vh', overflow: 'auto' }}
                ref={ref => setScrollParentRef(ref || undefined)}
            >
                <InfiniteScrollList
                    getPage={getMentorAvailabilityPage}
                    renderItem={renderAvailability}
                    emptyContent='No Upcoming Events'
                    scrollParentRef={scrollParentRef}
                />
            </div>
            <Modal
                fullScreen
                visible={modalVisible}
                title={'Edit Availability'}
                footer={<></>}
                onCancel={() => setModalVisible(false)}
            >
                <MentorAvailabilityDetails id={availabilityIdSelected} afterSave={afterSave} />
            </Modal>
        </Space>



    );
};

export default MentorAvailability;
