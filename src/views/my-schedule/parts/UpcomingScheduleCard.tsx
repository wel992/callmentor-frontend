import ViewAndEditMeeting from '@/views/my-schedule/parts/ViewAndEditMeetingModal';
import { Button, Card, Space, Typography, Image, Modal } from '@douyinfe/semi-ui';
import type { FC } from 'react';
import dayjs from '@/utils/dayjs';
import { useMenteeDataListStore, useMentorDataListStore, useRoleTypeStore } from '@/store/my-schedule/myScheduleStore';

const {
    Text,
    Title,
} = Typography;

const UpcomingScheduleCard: FC<{
    id: string;
}> = ({
    id,
}) => {
    const { renderRoleForNow: renderRole } = useRoleTypeStore();

    const handleViewAndEditMeetingButton = () => {
        Modal.info({
            keepDOM: false,
            centered: true,
            size: 'large',
            icon: null,
            cancelButtonProps: { theme: 'borderless' },
            okButtonProps: { theme: 'solid' },
            okText: 'Confirm',
            cancelText: 'Cancel',
            maskClosable: false,

            title: 'View & Edit Meeting',
            content: <ViewAndEditMeeting id={id} />,
        });
    };

    const actualRenderElementsMap = {
        mentor: () => {
            const { name, serviceType, startDate: date, imgAlt, imgSrc } = useMenteeDataListStore.getState()[id] ?? {};

            return {
                briefInfoArea: (
                    <>
                        <Title heading={3}>{name}</Title>
                        <Space vertical spacing={5} align='baseline'>
                            <Text strong>{serviceType}</Text>
                            <Text size='small'>{dayjs(date).format('llll')}</Text>
                        </Space>
                    </>
                ),
                buttonOperationArea: (
                    <Space spacing={15}>
                        <Button size='large' theme='solid'>
                            Join Meeting
                        </Button>
                        <Button size='large' theme='solid'>
                            Prepare Meeting
                        </Button>
                        <Button
                            size='large'
                            theme='light'
                            onClick={() => handleViewAndEditMeetingButton()}
                        >
                            View & Edit Meeting
                        </Button>
                    </Space>
                ),
                imgRenderElement: (
                    <Image src={imgSrc} alt={imgAlt} height={160} />
                ),
            };
        },
        mentee: () => {
            const { name = 'lalala', serviceType = 'xixixi', startDate = Date.now(), imgAlt = 'fjdsofsd', imgSrc } = useMentorDataListStore.getState()[id] ?? {};

            return {
                briefInfoArea: (
                    <>
                        <Title heading={3}>{name}</Title>
                        <Space vertical spacing={5} align='baseline'>
                            <Text strong>{serviceType}</Text>
                            <Text size='small'>{dayjs(startDate).format('llll')}</Text>
                        </Space>
                    </>
                ),
                buttonOperationArea: (
                    <Space spacing={15}>
                        <Button size='large' theme='solid'>
                            Join Meeting
                        </Button>
                        <Button size='large' theme='solid'>
                            Prepare Meeting
                        </Button>
                        <Button
                            size='large'
                            theme='light'
                            onClick={() => handleViewAndEditMeetingButton()}
                        >
                            View & Edit Meeting
                        </Button>
                    </Space>
                ),
                imgRenderElement: (
                    <Image src={imgSrc} alt={imgAlt} height={160} />
                ),
            };
        },
    };
    const { briefInfoArea, buttonOperationArea, imgRenderElement } = actualRenderElementsMap[renderRole]();

    return (
        <Card
            headerLine={false}
            bodyStyle={{ padding: '20px 25px' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', columnGap: 20 }}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        rowGap: 20,
                    }}
                >
                    {briefInfoArea}
                    {buttonOperationArea}
                </div>
                {imgRenderElement}
            </div>
        </Card>
    );
};

export default UpcomingScheduleCard;


