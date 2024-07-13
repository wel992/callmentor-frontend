
import { FC, useRef, useEffect, ReactNode, useState } from 'react';
import { Button,Space } from "@douyinfe/semi-ui";

const daysOfWeek=['Sun', 'Mon', 'Tues', 'Wes', 'Th', 'Fri', 'Sat'];
 
interface DayPickerProps {
    value?: string[]
    onChange: (selectedDays: string[]) => void;
}
const DayPicker: FC <DayPickerProps> = ({ value = [], onChange }) => {
    const [selectedDays, setSelectedDays] = useState<string[]>(value);
    const toggleDay = (day: string) => {
        const newSelectedDays = selectedDays.includes(day)
            ? selectedDays.filter(d => d !== day)
            : [...selectedDays, day];

        setSelectedDays(newSelectedDays);
        onChange(newSelectedDays);
    };
    return (
        <Space>
            {daysOfWeek.map((day, index) => (
                <Button
                    key={index}
                    theme={selectedDays.includes(day) ? 'solid' : 'light'}
                    onClick={() => toggleDay(day)}
                >
                    {day}
                </Button>
            ))}
        </Space>
      
    );
};
export default DayPicker;