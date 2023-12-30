import { Button, Card, Space, Typography, Image } from '@douyinfe/semi-ui';
import { FC } from 'react';
import dayjs from '@/utils/dayjs';
import { useMenteeDataListStore, useMentorDataListStore, useRoleInfoStore } from '@/store/my-schedule/myScheduleStore';

const {
    Text,
    Title,
} = Typography;

const PastScheduleCard: FC<{
    id: string;
}> = ({
    id,
}) => {
    const { renderRoleForNow: renderRole } = useRoleInfoStore();

    const actualRenderElementsMap = {
        mentee: () => {
            const { name, serviceType, startDate, imgAlt, imgSrc } = useMentorDataListStore.getState()[id];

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
                            View Agenda
                        </Button>
                        <Button
                            size='large'
                            theme='light'
                            onClick={() => {}}
                        >
                            View the Bill
                        </Button>
                    </Space>
                ),
                imgRenderElement: (
                    <Image src={imgSrc} alt={imgAlt} height={160} />
                ),
            };
        },
        mentor: () => {
            const { name, serviceType, startDate, imgAlt, imgSrc } = useMenteeDataListStore.getState()[id];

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
                            View Agenda
                        </Button>
                        <Button
                            size='large'
                            theme='light'
                            onClick={() => {}}
                        >
                            View the Bill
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
            // style={{ marginBottom: 10 }}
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

export default PastScheduleCard;