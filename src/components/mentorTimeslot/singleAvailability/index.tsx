import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormBuilder from '@/components/formBuilder';
import { createEntitySelf, updateEntitySelf, getEntityPage, getEntitySelfPage } from '@/api/models/generalEntity';
import { Modal, Skeleton, Space, Toast, Typography } from '@douyinfe/semi-ui';
import { availabilityFormMetadata } from '@/components/mentorTimeslot/singleAvailability/availability.form';
import { updateTimeRangeWithAvailability } from '@/api/models/service';
import { DayofWeek } from '@/models/dayofWeek';
import { IconInfoCircle } from '@douyinfe/semi-icons';
import moment from 'moment';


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
        }).send().then((avail) => {
            getEntityPage('DayofWeek')({
                page: 1,
                limit: 1000,
            }).send().then((dayOfWeeks) => {
                setDays(dayOfWeeks.data);
                if (avail.data.length > 0) {
                    setInitEntity(avail.data[0]);
                } else {
                    setInitEntity({
                        daysOfWeek: dayOfWeeks.data.filter(d => ![ 'Sat', 'Sun' ].includes(d.name)),
                        start: moment().startOf('day').add(9, 'hours').toDate(),
                        end: moment().startOf('day').add(17, 'hours').toDate(),
                        servicesAccepted: defaultServices,
                    });
                }
                setLoading(false);
            });
        });
    }, []);

    const createInitialTimeslots = async (values) => {
        setSaving(true);
        await updateTimeRangeWithAvailability({}).send();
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
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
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
                        saveButtonText='Continue'
                        saveButtonAlign='right'
                    />
                </Space>

            </Skeleton>
        </div>
    );
};

export default SingleMentorAvailability;
