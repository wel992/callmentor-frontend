import { Typography, Space } from '@douyinfe/semi-ui';

const MentorPrep = () => {
    const { Title, Text, Paragraph } = Typography;
    return (
        <Space vertical align='start' spacing={16}>
            <Title heading={2}>Mentor Preparation & Requirements</Title>
            <Title heading={3}>Review Resume:</Title>
            <ul className='docs-ul'>
                <li><Text>Go through the mentee’s resume, comments and profile. Understand their career goals and current challenges.</Text></li>
            </ul>
            <Title heading={3}>Plan the Agenda:</Title>
            <ul className='docs-ul'>
                <li><Text>Outline the structure of the meeting based on the service requirements.</Text></li>
                <li><Text>Allocate time for introductions, discussing the mentee's goals, providing feedback, and addressing their questions.</Text></li>
                <li><Text>Gather any resources, articles, or examples that might be useful for the mentee.</Text></li>
            </ul>
            <Title heading={3}>Agenda to follow</Title>
            <Title heading={5}>Punctuality:</Title>
            <ul className='docs-ul'>
                <li><Text>Be on time for the meeting. This sets a professional tone and shows respect for the mentee's time.</Text></li>
            </ul>

            <Title heading={5}>Professionalism:</Title>
            <ul className='docs-ul'>
                <li><Text>Be polite, listen actively, and avoid interrupting.</Text></li>
            </ul>

            <Title heading={5}>Clarity and Honesty:</Title>
            <ul className='docs-ul'>
                <li><Text>Provide clear and honest feedback.</Text></li>
                <li><Text>If you don't have an answer to a question, be honest about it.</Text></li>
            </ul>

            <Title heading={5}>Empathy and Support:</Title>
            <ul className='docs-ul'>
                <li><Text>Show empathy towards the mentee’s situation. Offer support and encouragement to help them feel confident in their career journey.</Text></li>
            </ul>

            <Title heading={5}>Background & Environment:</Title>
            <ul className='docs-ul'>
                <li><Text>Pick a quiet, well-lit spot for the meeting.</Text></li>
                <li><Text>Keep your background clean and free of distractions.</Text></li>
            </ul>

            <Title heading={5}>Internet Connection, Camera, Microphone:</Title>
            <ul className='docs-ul'>
                <li><Text>Check your internet connection, webcam, and microphone before the meeting to avoid technical issues.</Text></li>
            </ul>

            <Title heading={5}>Dress code:</Title>
            <ul className='docs-ul'>
                <li><Text>Dress professionally for the meeting. A neat and professional appearance helps set the right tone.</Text></li>
            </ul>

            <br />

            <Paragraph><Text strong>Note:</Text> Students have the right to request a refund if:</Paragraph>
            <ul className='docs-ul'>
                <li><Text>The mentor displays inappropriate behavior against the requirements mentioned above during the meeting, or</Text></li>
                <li><Text>The service significantly differs from the service requirements and description.</Text></li>
            </ul>
        </Space>
    );
};

export default MentorPrep;