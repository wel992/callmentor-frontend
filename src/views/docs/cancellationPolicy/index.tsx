import { Typography, Space } from '@douyinfe/semi-ui';

const CancellationPolicy = () => {
    const { Title, Text, Paragraph } = Typography;
    return (
        <div className='content-container'>
            <Space vertical align='start' spacing={26}>
                <Title heading={2}>Cancellation policy</Title>
                <ul className='docs-ul'>
                    <li><Text>If the mentor doesn’t accept the order 12 hours before the meeting, it will be canceled automatically.</Text></li>
                    <li>
                        <Text>
                      Don't worry, Callmentor will send you two email reminders:
                        </Text>
                        <ul className='docs-ul'>
                            <li><Text>When the mentee places the order.</Text></li>
                            <li><Text>24 hours before the meeting starts.</Text></li>
                        </ul>
                    </li>
                    <li><Text>The mentor may cancel the meeting without penalty up to 12 hours in advance. </Text></li>
                    <li><Text>However, canceling within 12 hours will harm the mentor's credit. If the credit score drops too low, the mentor's account will be frozen.</Text></li>
                    <li>
                        <Text>
                        If the mentor accepts the meeting but does not attend:
                        </Text>
                        <ul className='docs-ul'>
                            <li><Text>The full fee will be refunded to the mentee.</Text></li>
                            <li><Text>The mentor will receive an absence record. Multiple absences will result in the mentor's account being frozen.</Text></li>
                        </ul>
                    </li>
                    <li><Text>Mentors cannot reschedule, but can cancel the meeting.</Text></li>
                </ul>
            </Space>
        </div>
    );
};

export default CancellationPolicy;