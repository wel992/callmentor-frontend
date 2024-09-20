import { useState } from 'react';
import { Space, Button, Toast, Card, Modal, Typography } from '@douyinfe/semi-ui';
import { deleteEntitySelf, getEntitySelfPage } from '@/api/models/generalEntity';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { isoStringToLocaleTime } from '@/utils/dateTimeHelper';
import MentorAvailabilityDetails from '@/components/mentorTimeslot/mentor-availability/details';
import { updateTimeRangeWithAvailability } from '@/api/models/service';
import { IconDelete, IconEdit, IconPlus, IconRefresh2 } from '@douyinfe/semi-icons';
import { useMentorTimeslotStore } from '@/store/components/mentorTimeslotStore';

const MentorAvailability = ({ afterPublish }) => {
    const { Text } = Typography;
    const { Meta } = Card;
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
        Modal.confirm({
            title: 'Delete Availability',
            content: (
                <Space vertical align='start'>
                    <Text>
                        Are you sure you want to <Text strong>delete</Text> this availability?
                    </Text>
                </Space>
            ),
            onOk: () => {
                deleteEntitySelf('Availability', id)()
                    .send()
                    .then(() => {
                        setGetMentorAvailabilityPage(() => getMentorAvailabilityPageConst);
                        useMentorTimeslotStore.setState((state) => {
                            state.okToClose = false;
                        });
                        Toast.success('Deleted Successfully!');
                    });
            },
            okText: 'OK',
            cancelText: 'Cancel',
        });
    };

    const publishAvailability = () => {
        setPublishing(true);
        updateTimeRangeWithAvailability({}).send().then(() => {
            useMentorTimeslotStore.setState((state) => {
                state.okToClose = true;
            });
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
        const frequencyString = `${isoStringToLocaleTime(availability.start)} - ${isoStringToLocaleTime(availability.end)} Every Week on ${availability.daysOfWeek.map(d => d.name).join(', ')}`;
        return (
            <Card className='w-100'>
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Meta
                            title={frequencyString}
                            description={`Provide: ${availability.servicesAccepted.map(s => s.serviceType.name).join(', ')}`}
                        />
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Space align='start'>
                            <Button
                                theme='solid'
                                type='primary'
                                onClick={() => {
                                    setAvailabilityIdSelected(availability.id);
                                    setModalVisible(true);
                                }}
                                icon={<IconEdit />}
                            />
                            <Button
                                type='tertiary'
                                className='no-bg-button'
                                onClick={() => {
                                    deleteFunc(availability.id);
                                }}
                                icon={<IconDelete />}
                            />
                        </Space>

                    </div>
                </div>
            </Card>
        );
    };

    const afterSave = () => {
        setModalVisible(false);
        setGetMentorAvailabilityPage(() => getMentorAvailabilityPageConst);
        useMentorTimeslotStore.setState((state) => {
            state.okToClose = false;
        });
    };

    return (
        <Space vertical className='w-100' align='start'>
            <div className='content-container'>
                <Space align='start' className='w-100'>
                    <Button
                        type='tertiary'
                        className='no-bg-button'
                        onClick={() => {
                            setAvailabilityIdSelected(-1);
                            setModalVisible(true);
                        }}
                        icon={<IconPlus />}
                    >
                        Add New Availability
                    </Button>
                    <Button
                        type='primary'
                        theme='solid'
                        onClick={publish}
                        loading={publishing}
                        icon={<IconRefresh2 />}
                    >
                        Publish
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
                    emptyContent='No Availability Found'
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
