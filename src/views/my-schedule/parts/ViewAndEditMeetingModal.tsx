/* eslint-disable react-hooks/rules-of-hooks */
import { Card, Image, Space, Typography } from '@douyinfe/semi-ui';
import dayjs from '@/utils/dayjs';
import { FC } from 'react';
import { useMenteeDataListStore, useMentorDataListStore, useRoleTypeStore, useServiceDataStore } from '@/store/view-and-edit-meeting-modal/viewAndEditMeetingStore';

const { Title, Text } = Typography;

const ViewAndEditMeeting: FC = () => {
    let { renderRole } = useRoleTypeStore();

    const { date, serviceType, serviceIntroduction } = useServiceDataStore();
    const serviceRender = (
        <div>
            <Space vertical spacing={5} align='start'>
                <span>
                    <Text strong>{'Service Type: '}</Text>
                    <Text>{serviceType}</Text>
                </span>
                <span>
                    <Text strong>{'Date: '}</Text>
                    <Text>{dayjs(date).format('ddd, MMM D, YYYY')}</Text>
                </span>
                <Text strong>{serviceIntroduction}</Text>
            </Space>
        </div>
    );

    const renderRoleMap = {
        mentor: () => {
            const { name, jobTitle, imgAlt, imgSrc } = useMentorDataListStore();
            return {
                actualRenderBriefContent: (
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            rowGap: 10,
                            paddingTop: 5,
                        }}
                    >
                        <Title heading={3}>{name}</Title>
                        <Title heading={6}>{jobTitle}</Title>
                    </div>
                ),
                actualRenderImg: (
                    <Image src={imgSrc} alt={imgAlt} height={160} />
                ),
            };
        },
        mentee: () => {
            const { name, school, degree, industry, imgAlt, imgSrc } = useMenteeDataListStore();
            return {
                actualRenderBriefContent: (
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            rowGap: 5,
                            paddingTop: 5,
                        }}
                    >
                        <Title heading={4}>{name}</Title>
                        <Space vertical spacing={5} align='start'>
                            <span>
                                <Text strong>{'Education (school): '}</Text>
                                <Text>{school}</Text>
                            </span>
                            <span>
                                <Text strong>{'Degree: '}</Text>
                                <Text>{degree}</Text>
                            </span>
                            <span>
                                <Text strong>{'Industry: '}</Text>
                                <Text>{industry}</Text>
                            </span>
                        </Space>
                    </div>
                ),
                actualRenderImg: (
                    <Image src={imgSrc} alt={imgAlt} height={160} />
                ),
            };
        },
    };

    const { actualRenderBriefContent, actualRenderImg } = renderRoleMap[renderRole]();
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                rowGap: 10,
                overflow: 'auto',
                height: 500,
                paddingTop: 15,
            }}
        >
            <div style={{ display: 'flex', columnGap: 20 }}>
                {actualRenderImg}
                {actualRenderBriefContent}
            </div>
            <Card
                headerLine={false}
                bodyStyle={{ padding: '20px 15px' }}
                style={{ marginBottom: 10, width: '100%' }}
            >
                {serviceRender}
            </Card>
        </div>
    );
};

export default ViewAndEditMeeting;