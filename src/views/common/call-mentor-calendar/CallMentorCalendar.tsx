import Calendar, { EventObject } from '@douyinfe/semi-ui/lib/es/calendar';
import cn from 'classnames';
import { CSSProperties, FC } from 'react';

interface ICallMentorCalendar {
    events?: EventObject[];
}

const dailyEventStyle = {
    borderRadius: '3px',
    boxSizing: 'border-box',
    border: 'var(--semi-color-primary) 1px solid',
    padding: '10px',
    backgroundColor: 'var(--semi-color-primary-light-default)',
    height: '100%',
    // wordWrap: 'break-word',
    overflow: 'hidden',
} as CSSProperties;
const allDayStyle = {
    borderRadius: '3px',
    boxSizing: 'border-box',
    border: 'var(--semi-color-bg-1) 1px solid',
    padding: '2px 4px',
    backgroundColor: 'var(--semi-color-primary-light-active)',
    height: '100%',
    // wordWrap: 'break-word',
    overflow: 'hidden',
} as CSSProperties;

const dailyStyle = true ? allDayStyle : dailyEventStyle;

/**
 * A encapsulation version based on "@douyinfe/semi-ui/lib/es/calendar"
 * @hint To avoid the issue of not re-rendering and reflowing, keep the 'keepDom' prop on when you wrap Tabs
 * outside a Calendar
 */
const CallMentorWeekCalendar: FC<ICallMentorCalendar> = ({ events = [] }) => {
    const eventss = [
        {
            key: '111',
            start: new Date(2023, 11, 10, 14, 45, 0),
            end: new Date(2023, 11, 10, 15, 45, 0),
            children: <div style={dailyStyle}>Mock Interview</div>,
        },
        {
            key: '222',
            start: new Date(2023, 11, 10, 16, 45, 0),
            end: new Date(2023, 11, 10, 17, 45, 0),
            children: <div style={dailyStyle}>Mock Interview</div>,
        },
        {
            key: '333',
            start: new Date(2023, 11, 10, 18, 45, 0),
            end: new Date(2023, 11, 10, 19, 45, 0),
            children: <div style={dailyStyle}>Mock Interview</div>,
        },
    ];
    return (
        <div className={cn('calendarWrapper')}>
            <Calendar
                mode='range'
                range={[ new Date(), new Date(2024, 1, 10) ]}
                events={eventss}
                showCurrTime={false}
                displayValue={new Date()}
            />
        </div>
    );
};

export default CallMentorWeekCalendar;