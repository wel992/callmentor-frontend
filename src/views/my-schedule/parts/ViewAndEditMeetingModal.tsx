/* eslint-disable react-hooks/rules-of-hooks */
import { Card, Image, Space, Typography } from '@douyinfe/semi-ui';
import dayjs from '@/utils/dayjs';
import { FC, useEffect } from 'react';
import { initialization, useMenteeDataListStore, useMentorDataListStore, useRoleTypeStore, useServiceDataStore } from '@/store/my-schedule/view-and-edit-meeting-modal/viewAndEditMeetingStore';

const { Title, Text } = Typography;

const ViewAndEditMeeting: FC<{id: string}> = ({ id }) => {
    const { renderRoleForNow: renderRole } = useRoleTypeStore();
    const mentorDataList = useMentorDataListStore();
    const menteeDataList = useMenteeDataListStore();

    useEffect(() => {
        initialization(id);
    }, [id]);

    const { startDate, endDate, serviceType, serviceIntroduction } = useServiceDataStore();
    const serviceRender = (
        <div>
            <Space vertical spacing={5} align='start'>
                <span>
                    <Text strong>{'Service Type: '}</Text>
                    <Text>{serviceType}</Text>
                </span>
                <span>
                    <Text strong>{'Date: '}</Text>
                    <Text>{`${dayjs(startDate).format('ddd, MMM D, YYYY h:mm A')} ~ ${dayjs(endDate).format('ddd, MMM D, YYYY h:mm A')}`}</Text>
                </span>
                <Text strong>{serviceIntroduction}</Text>
            </Space>
        </div>
    );

    const renderRoleMap = {
        mentee: () => {
            const { name, jobTitle, imgAlt, imgSrc } = mentorDataList;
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
        mentor: () => {
            const { name, school, degree, industry, imgAlt, imgSrc } = menteeDataList;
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
            {
                /**
                 * TODO：在此添加order组件，连接对应自定义store，在Schedule store中可以拿到对应的orderID
                 */
            }
        </div>
    );
};

export default ViewAndEditMeeting;