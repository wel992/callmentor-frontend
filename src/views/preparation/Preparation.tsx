import cn from 'classnames';
import prepPageStyle from './preparation.module.scss';
import { Card, TabPane, Tabs, Typography, Upload, TextArea, Space, Button } from '@douyinfe/semi-ui';
import { useMemo } from 'react';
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
                        <Title heading={6}>
                            Please Upload Your CV / Resume Here:
                        </Title>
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
                                // dragMainText={'点击上传文件或拖拽文件到这里'}
                                // dragSubText='支持任意类型文件'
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
                            <Text strong>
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
                            <Text strong>
                                {`${index + 1}. ${text}`}
                            </Text>
                        ))}
                    </Space>
                </Card>
                <div className={buttonGroup}>
                    <Button theme='solid' type='primary'>Confirm</Button>
                    <Button theme='light' type='primary'>Skip</Button>
                </div>
            </Card>
        </div>
    );
};

export default Preparation;