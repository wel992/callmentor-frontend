import cn from 'classnames';
import prepPageStyle from './preparation.module.scss';
import { Card, TabPane, Tabs, Typography, Upload, TextArea, Space, Button } from '@douyinfe/semi-ui';
import { setTextToMentor, usePrepStore } from '@/store/preparationStore';

const { Text, Title } = Typography;

const {
    prepPageWrapper,
    buttonGroup,
} = prepPageStyle;

const Preparation = () => {
    const { textToMentor, meetingInstructions, commonQuestion } = usePrepStore();

    return (
        <div className={cn(prepPageWrapper)}>
            <Card
                title={
                    <Title heading={3}>
                        Here we go! Prepare for your Appointment!
                    </Title>
                }
                bordered={false}
            >
                <Card
                    title={
                        <Title heading={5}>
                            From Mentee:
                        </Title>
                    }
                    style={{ marginBottom: '15px' }}
                >
                    <Card
                        title={
                            'CV / Resume: '
                        }
                        bordered={false}
                    >
                        <Tabs type='button' keepDOM={false}>
                            <TabPane itemKey='1' tab='Meeting With Uploaded CV / Resume'>
                                <div style={{ padding: '20px 0' }}>
                                    <Text strong link={{ href: 'https://semi.design/' }}>
                                        Preview your resume
                                    </Text>
                                </div>
                            </TabPane>
                            <TabPane itemKey='2' tab='Upload a Temporary CV / Resume'>
                                <Upload
                                    action='https://api.semi.design/upload'
                                    draggable
                                />
                            </TabPane>
                        </Tabs>
                    </Card>
                    <Card
                        title={
                            <Title heading={6}>
                                Anything you want your mentor know before the meeting
                            </Title>
                        }
                        bordered={false}
                    >
                        <TextArea
                            maxCount={100}
                            showClear
                            value={textToMentor}
                            onChange={(val: string) => setTextToMentor(val)}
                        />
                    </Card>
                    <Card
                        title={
                            <Title heading={6}>
                                Meeting Instructions
                            </Title>
                        }
                        bordered={false}
                    >
                        <Space vertical spacing={10} align='start'>
                            {meetingInstructions.map((text, index) => (
                                <Text strong key={`${text}-${index}`}>
                                    {`${index}. ${text}`}
                                </Text>
                            ))}
                        </Space>
                    </Card>
                    <Card
                        title={
                            <Title heading={6}>
                                Common Question
                            </Title>
                        }
                        bordered={false}
                    >
                        <Space vertical spacing={10} align='start'>
                            {commonQuestion.map((text, index) => (
                                <Text strong key={`${text}-${index}`}>
                                    {`${index + 1}. ${text}`}
                                </Text>
                            ))}
                        </Space>
                    </Card>
                </Card>
                <Card
                    title={
                        <Title heading={5}>
                            From Mentor:
                        </Title>
                    }
                >
                    <Card
                        title={
                            <Title heading={6}>
                                Agenda Content (.pdf, .doc or .ppt)
                            </Title>
                        }
                        bordered={false}
                    >
                        <Upload
                            action='https://api.semi.design/upload'
                            draggable
                        />
                    </Card>
                </Card>
                <div className={buttonGroup}>
                    <Button theme='solid' type='primary'>Confirm</Button>
                    <Button theme='light' type='primary'>Back to My Schedule</Button>
                </div>
            </Card>
        </div>
    );
};

export default Preparation;