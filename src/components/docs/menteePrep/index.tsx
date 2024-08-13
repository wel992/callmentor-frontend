import { Typography, Space } from '@douyinfe/semi-ui';

const MenteePrep = () => {
    const { Title, Text, Paragraph } = Typography;
    return (
        <Space vertical align='start' spacing={16}>
            <Title heading={2}>Mentee Preparation & Requirements</Title>
            <Title heading={3}>Prepare Questions:</Title>
            <ul className='docs-ul'>
                <li><Text>Write down a list of thoughtful questions.</Text></li>
                <li><Text>Focus on topics like career progression, industry trends, and advice on skills development.</Text></li>
            </ul>
            <Title heading={3}>Agenda to follow</Title>
            <Title heading={5}>Being on time:</Title>
            <ul className='docs-ul'>
                <li><Text>Log in on time or 5 minutes earlier. It shows respect for your mentor’s schedule.</Text></li>
            </ul>
            <Title heading={5}>Professionalism:</Title>
            <ul className='docs-ul'>
                <li><Text>Be polite, listen actively, and avoid interrupting.</Text></li>
            </ul>
            <Title heading={5}>Be Honest:</Title>
            <ul className='docs-ul'>
                <li><Text>If you don’t understand something or need further clarification, don’t hesitate to ask.</Text></li>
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
                <li><Text>Wear a clean shirt or blouse and neat pants or a skirt.</Text></li>
                <li><Text>Avoid overly casual clothes like pajamas or gym clothes.</Text></li>
                <li><Text>Avoid clothes with loud patterns, bright colors, or distracting graphics.</Text></li>
                <li><Text>Avoid anything too revealing.</Text></li>
            </ul>
        </Space>
    );
};

export default MenteePrep;