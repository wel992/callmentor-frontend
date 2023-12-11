/* eslint-disable react/jsx-props-no-multi-spaces */
import { Button, Modal } from '@douyinfe/semi-ui';
import Calendar, { EventObject } from '@douyinfe/semi-ui/lib/es/calendar';
import cn from 'classnames';
import { CSSProperties, FC, useEffect } from 'react';


interface ICallMentorCalendar {
    events?: (Omit<EventObject, 'children'> & {eventPrompt: string})[];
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
    cursor: 'pointer',
    userSelect: 'none',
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
    cursor: 'pointer',
    userSelect: 'none',
} as CSSProperties;

const dailyStyle = true ? allDayStyle : dailyEventStyle;

/**
 * A encapsulation version based on "@douyinfe/semi-ui/lib/es/calendar"
 * @hint To avoid the issue of not re-rendering and reflowing, keep the 'keepDom' prop on when you wrap Tabs
 * outside a Calendar
 * @BTW It is necessary to passing a Start or End props to the object element in events array
 */
const CallMentorWeekCalendar: FC<ICallMentorCalendar> = ({ events = [] }) => {
    const actualEventObj = events.map(({ eventPrompt, key, ...leftArgs }, index) => (
        {
            key,
            children: (<div
                key={`${key}-${index}`}
                onClick={() => Modal.confirm({
                    // icon: <div />,
                    title: 'lalala',
                    content: 'xixixi',
                    mask: true,
                    maskClosable: false,
                    centered: true,
                    cancelText: 'Cancel',
                    okText: 'Add',
                })}
                style={dailyStyle}
            >
                {eventPrompt}
            </div>),
            ...leftArgs,
        }
    ));

    return (
        <div className={cn('calendarWrapper')}>
            <Calendar
                mode='range'

                /* From Today to the latest event day got from the event obj array */
                /**
                 * TODO: replace the end date here with a new calculated date obj got from the latest event day obj
                 */
                range={[ new Date('2023-11-30T07:15:16.709Z'), new Date(2024, 1, 10) ]}

                /* Event Obj Array */
                events={actualEventObj}

                /* Do not show current time red line */
                showCurrTime={false}

                /* Start From Today */
                displayValue={new Date()}

                width={'100%'}
            />
        </div>
    );
};

export default CallMentorWeekCalendar;