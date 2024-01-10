import { Button, Space, Calendar } from '@douyinfe/semi-ui';

const WrappedCalendar = () => {
    return (
        <Calendar
            events={[]}
            mode='week'
            displayValue={new Date()}
        />
    );
};

export default WrappedCalendar;