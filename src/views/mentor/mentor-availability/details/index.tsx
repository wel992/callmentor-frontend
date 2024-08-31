import React, { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import FormBuilder from '@/components/formBuilder';
import { createEntitySelf, updateEntitySelf, getEntitySelf, getEntityPage } from '@/api/models/generalEntity';
import { Modal, Skeleton, Space, Toast, Typography } from '@douyinfe/semi-ui';
import useCurrentUserStore from '@/store/currentUserStore';
import { availabilityFormMetadata } from '@/views/mentor/mentor-availability/details/availability.form';
import moment from 'moment';
import { addTimeRange } from '@/api/models/service';
import { DayofWeek } from '@/models/dayofWeek';

const MentorAvailabilityDetails: FC = () => {
    const { Text } = Typography;

    const { id } = useParams();
    const navigate = useNavigate();
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const [ saving, setSaving ] = useState(false);
    const [ loading, setLoading ] = useState(true);
    const [ initEntity, setInitEntity ] = useState<any>(undefined);
    const [ days, setDays ] = useState<DayofWeek[]>([]);

    useEffect(() => {
        const numId = parseInt(id || '-1');
        if (numId > 0 && currentUser && currentUser.id > 0) {
            setLoading(true);
            getEntitySelf('Availability', numId)().send().then((result) => {
                setInitEntity(result);
                setLoading(false);
            });
        } else if (currentUser && currentUser.id > 0) {
            setLoading(false);
        }
    }, [ id, currentUser ]);

    useEffect(() => {
        getEntityPage('DayofWeek')({
            page: 1,
            limit: 1000,
        }).send().then((result) => {
            setDays(result.data);
        });
    }, []);

    const createInitialTimeslots = (values) => {
        // find next Sunday
        const nextSunday = new Date();
        nextSunday.setDate(nextSunday.getDate() + (((7 - nextSunday.getDay()) % 7) || 7));

        // find all dates in the next 4 weeks that match the selected days
        const dates = [] as Date[];
        const startDate = moment(nextSunday).startOf('day');
        const endDate = moment(nextSunday).startOf('day').add(4, 'weeks');
        const daysOfWeek = values.daysOfWeek.map(d => days.find(day => day.id === d.id)?.value);
        while (startDate.isBefore(endDate)) {
            if (daysOfWeek.includes(startDate.day())) {
                dates.push(startDate.toDate());
            }
            startDate.add(1, 'd');
        }

        const times = [] as { start: Date; end: Date }[];

        for (const date of dates) {
            times.push({
                start: moment(date).set('hour', values.start.getHours()).set('minute', values.start.getMinutes()).toDate(),
                end: moment(date).set('hour', values.end.getHours()).set('minute', values.end.getMinutes()).toDate(),
            });
        }

        const payload = {
            times,
            mentorId: values.mentorId,
            servicesAccepted: values.servicesAccepted,
        };

        addTimeRange(payload).send().then((_) => {
            Toast.success('Initial Timeslots Created Successfully!');
            setSaving(false);
            navigate('/mentor/availability/');
        });
    };

    const handleSubmit = (values: any) => {
        setSaving(true);
        values.mentorId = currentUser?.mentorId;
        values.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const ifNew = !values.id || values.id <= 0;
        const request = ifNew
            ? createEntitySelf('Availability')(values)
            : updateEntitySelf('Availability')(values);
        request.send().then(() => {
            if (ifNew) {
                Modal.confirm({
                    title: 'Initial Timeslots',
                    content: (
                        <Space vertical align='start'>
                            <Text>
                                We will create initial timeslots for the next 4 weeks based on your availability. Is this OK?
                            </Text>
                        </Space>
                    ),
                    onOk: () => createInitialTimeslots(values),
                    okText: 'OK',
                    cancelText: 'Cancel',
                });
            } else {
                Toast.success('Saved Successfully!');
                setSaving(false);
                navigate('/mentor/availability/');
            }
        });
    };

    const placeholder = (
        <div>
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
        </div>
    );

    return (
        <div className='content-container'>
            <Skeleton placeholder={placeholder} loading={loading} active>
                <FormBuilder
                    fieldConfigs={availabilityFormMetadata(currentUser)}
                    initEntity={initEntity}
                    handleSubmit={handleSubmit}
                    saving={saving}
                />
            </Skeleton>
        </div>
    );
};

export default MentorAvailabilityDetails;
