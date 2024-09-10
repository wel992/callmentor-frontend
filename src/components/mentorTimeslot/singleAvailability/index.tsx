import React, { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import FormBuilder from '@/components/formBuilder';
import { createEntitySelf, updateEntitySelf, getEntitySelf, getEntityPage, getEntitySelfPage } from '@/api/models/generalEntity';
import { Modal, Skeleton, Space, Toast, Typography } from '@douyinfe/semi-ui';
import { availabilityFormMetadata } from '@/components/mentorTimeslot/singleAvailability/availability.form';
import moment from 'moment';
import { addTimeRange, batchDeleteTimeRange } from '@/api/models/service';
import { DayofWeek } from '@/models/dayofWeek';
import { IconInfoCircle } from '@douyinfe/semi-icons';

const SingleMentorAvailability = ({
    mentorId,
    afterSave,
    defaultServices = [] as number[],
    needConfirm = true,
    from = 'service',
}) => {
    const { Text } = Typography;
    const navigate = useNavigate();
    const [ saving, setSaving ] = useState(false);
    const [ loading, setLoading ] = useState(true);
    const [ initEntity, setInitEntity ] = useState<any>(undefined);
    const [ days, setDays ] = useState<DayofWeek[]>([]);

    useEffect(() => {
        setLoading(true);
        getEntitySelfPage('Availability')({
            page: 1,
            limit: 1,
        }).send().then((result) => {
            if (result.data.length > 0) {
                setInitEntity(result.data[0]);
            } else {
                setInitEntity({
                    servicesAccepted: defaultServices,
                });
            }
            setLoading(false);
        });
    }, []);

    useEffect(() => {
        getEntityPage('DayofWeek')({
            page: 1,
            limit: 1000,
        }).send().then((result) => {
            setDays(result.data);
        });
    }, []);

    const createInitialTimeslots = async (values) => {
        setSaving(true);
        // remove all timeslots
        await batchDeleteTimeRange({ start: new Date(), end: undefined }).send();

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

        await addTimeRange(payload).send();
        Toast.success('Initial Timeslots Created Successfully!');
        setSaving(false);

        if (afterSave) {
            afterSave();
        }
    };

    const handleSubmit = (values: any) => {
        setSaving(true);
        values.mentorId = mentorId;
        values.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const ifNew = !values.id || values.id <= 0;
        const request = ifNew
            ? createEntitySelf('Availability')(values)
            : updateEntitySelf('Availability')(values);
        request.send().then(() => {
            setSaving(false);
            if (needConfirm) {
                Modal.confirm({
                    title: 'Initializing Timeslots',
                    content: (
                        <Space vertical align='start'>
                            <Text>
                                    We will remove all the current timeslots and create initial timeslots for the next 4 weeks based on your availability. Is this OK?
                            </Text>
                        </Space>
                    ),
                    onOk: () => createInitialTimeslots(values),
                    okText: 'OK',
                    cancelText: 'Cancel',
                });
            } else {
                createInitialTimeslots(values);
            }
        });
    };

    const placeholder = (
        <div>
            <Skeleton.Paragraph />
            <br />
            <Skeleton.Paragraph />
        </div>
    );

    return (
        <div className='content-container'>
            <Skeleton placeholder={placeholder} loading={loading} active>
                <Space vertical align='start' className='w-100'>
                    <Space align='center'>
                        <IconInfoCircle />
                        <Text>
                    Your calendar will be updated weekly according to your availability. Kindly ensure your availability is always current.
                        </Text>
                    </Space>

                    <br />

                    <FormBuilder
                        fieldConfigs={availabilityFormMetadata(mentorId, from)}
                        initEntity={initEntity}
                        handleSubmit={handleSubmit}
                        saving={saving}
                    />
                </Space>

            </Skeleton>
        </div>
    );
};

export default SingleMentorAvailability;
