import { Button, Space, Calendar, Radio, RadioGroup, Typography, Spin } from '@douyinfe/semi-ui';
import useWrappedCalendarStore, { getTitle, getStart, getEnd } from '@/store/components/wrappedCalendarStore';
import { IconChevronLeft, IconChevronRight } from '@douyinfe/semi-icons';
import moment from 'moment';
import { useEffect } from 'react';

const WrappedCalendar = ({
    defaultMode = 'month',
    events = [] as any[],
    onClick = (e, date) => {},
    loading = false,
}) => {
    const { Title, Text } = Typography;

    const { mode, displayValue, step, title } = useWrappedCalendarStore();

    const onModeChange = (e) => {
        useWrappedCalendarStore.setState((state) => {
            state.mode = e.target.value;
            switch (e.target.value) {
            case 'month':
                state.step = 'M';
                break;
            case 'week':
                state.step = 'w';
                break;
            case 'day':
            default:
                state.step = 'd';
                break;
            }
            state.start = getStart(displayValue, e.target.value);
            state.end = getEnd(displayValue, e.target.value);
            state.title = getTitle(displayValue, e.target.value);
        });
    };

    const next = () => {
        useWrappedCalendarStore.setState((state) => {
            const newDisplayValue = moment(displayValue).add(1, step).toDate();
            state.displayValue = newDisplayValue;
            state.start = getStart(newDisplayValue, mode);
            state.end = getEnd(newDisplayValue, mode);
            state.title = getTitle(newDisplayValue, mode);
        });
    };

    const prev = () => {
        useWrappedCalendarStore.setState((state) => {
            const newDisplayValue = moment(displayValue).add(-1, step).toDate();
            state.displayValue = newDisplayValue;
            state.start = getStart(newDisplayValue, mode);
            state.end = getEnd(newDisplayValue, mode);
            state.title = getTitle(newDisplayValue, mode);
        });
    };

    const renderDateDisplay = (date) => {
        return (
            <Space>
                <Title heading={5}>{date.getDate()}</Title>
                <Text>{moment(date).format('ddd')}</Text>
            </Space>
        );
    };

    useEffect(() => {
        // console.log('events changed', events);
    }, [events]);

    useEffect(() => {
        if (mode !== defaultMode) {
            onModeChange({ target: { value: defaultMode } });
        }
    }, [defaultMode]);

    return (
        <Space vertical align='center' className='w-100'>
            {/* <RadioGroup onChange={e => onModeChange(e)} value={mode} type='button'>
                <Radio value={'day'}>Day</Radio>
                <Radio value={'week'}>Week</Radio>
                <Radio value={'month'}>Month</Radio>
            </RadioGroup> */}
            <Space align='center' spacing={16}>
                <Button
                    theme='solid'
                    type='tertiary'
                    icon={<IconChevronLeft />}
                    onClick={prev}
                />
                <Title heading={5}>{title} { loading ? <Spin /> : undefined }</Title>
                <Button
                    theme='solid'
                    type='tertiary'
                    icon={<IconChevronRight />}
                    onClick={next}
                />
            </Space>
            <Calendar
                events={[...events]}
                mode={mode}
                displayValue={displayValue}
                renderDateDisplay={renderDateDisplay}
                onClick={onClick}
                width={'100%'}
                height={'100%'}
            />
        </Space>

    );
};

export default WrappedCalendar;