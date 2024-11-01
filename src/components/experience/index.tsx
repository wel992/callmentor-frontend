import { displayMonthYear } from '@/utils/dateTimeHelper';
import { IconBriefcase, IconBeaker, IconDelete, IconEdit, IconPlus } from '@douyinfe/semi-icons';
import { Space, Typography, Card, List, Avatar, Tag, Modal, Button, Toast } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import { createEntitySelf, deleteEntitySelf, getEntityPage, updateEntitySelf } from '@/api/models/generalEntity';
import { experienceFormMetadata } from '@/components/experience/experience.form';
import { educationFormMetadata } from '@/components/experience/education.form';
import FormBuilder from '@/components/formBuilder';
import useMentorProfileStore from '@/store/mentorProfileStore';
import useMenteeProfileStore from '@/store/menteeProfileStore';
import moment from 'moment';

const ExperienceComponent = ({
    type,
    userId,
    mentor,
    mentee,
    editable,
}) => {
    const { Meta } = Card;
    const { Title, Text, Paragraph } = Typography;
    const [ data, setData ] = useState([]);
    const [ loading, setLoading ] = useState(false);
    const [ formMetadata, setFormMetadata ] = useState<any[]>([]);
    const [ experienceModalVisible, setExperienceModalVisible ] = useState(false);
    const [ saving, setSaving ] = useState(false);
    const [ experienceSelected, setExperienceSelected ] = useState({ });

    const experienceValidate = (values) => {
        const error = {
            company: !values?.company ? 'Company is required' : undefined,
            jobTitle: !values?.jobTitle ? 'Job Title is required' : undefined,
            jobTypeId: !values?.jobTypeId ? 'Job Type is required' : undefined,
            startDate: !values?.startDate ? 'Start Date is required' : undefined,
            endDate: undefined,
        } as any;
        if (moment(values?.startDate).isAfter(moment(values?.endDate || undefined))) {
            error['endDate'] = 'End date must be later than start date';
        }

        return error.company || error.jobTitle || error.jobTypeId || error.startDate || error.endDate ? error : null;
    };

    const educationValidate = (values) => {
        const error = {
            schoolId: !values?.schoolId ? 'School is required' : undefined,
            degreeId: !values?.degreeId ? 'Degree is required' : undefined,
            major: !values?.major ? 'Major is required' : undefined,
            startDate: !values?.startDate ? 'Start Date is required' : undefined,
            endDate: undefined,
        } as any;
        if (moment(values?.startDate).isAfter(moment(values?.endDate || undefined))) {
            error['endDate'] = 'End date must be later than start date';
        }

        return error.schoolId || error.degreeId || error.major || error.startDate || error.endDate ? error : null;
    };
    const [ validate, setValidate ] = useState<any>(() => experienceValidate);

    const renderExperience = (experience) => {
        const title = experience.jobTitle;
        return (
            <Card
                className='w-100'
                bordered={false}
                bodyStyle={{ paddingLeft: '0', paddingRight: '0' }}
            >
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Meta
                            title={experience.company}
                            description={title}
                            avatar={
                                <Avatar
                                    size='default'
                                    shape='square'
                                    color='green'
                                >
                                    <IconBriefcase size='large' />
                                </Avatar>
                            }
                        />
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Space align='center' className='w-100'>
                            <Tag size='large' color='indigo' shape='circle'>
                                {experience.startDate ? displayMonthYear(experience.startDate) : ''} - {experience.endDate ? displayMonthYear(experience.endDate) : 'Present'}
                            </Tag>
                            {editable ? (
                                <Button
                                    theme='solid'
                                    type='primary'
                                    onClick={() => edit(experience)}
                                    icon={<IconEdit />}
                                />
                            ) : undefined}
                            {!experience.fromParent && editable ? (
                                <Button
                                    type='tertiary'
                                    className='no-bg-button'
                                    onClick={() => deleteExperience(experience)}
                                    icon={<IconDelete />}
                                />
                            ) : undefined}
                        </Space>
                    </div>
                </div>
            </Card>
        );
    };

    const renderEducation = (education) => {
        const major = education.major?.map(major => major.name).join(', ');
        const description = (
            <Paragraph>
                {education.degree?.name} in {major}
            </Paragraph>
        );
        return (
            <Card
                className='w-100'
                bordered={false}
                bodyStyle={{ paddingLeft: '0', paddingRight: '0' }}
            >
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Meta
                            title={education.school?.name}
                            description={description}
                            avatar={
                                <Avatar
                                    size='default'
                                    shape='square'
                                    color='orange'
                                >
                                    <IconBeaker size='large' />
                                </Avatar>
                            }
                        />
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Space align='center' className='w-100'>
                            <Tag size='large' color='indigo' shape='circle'>
                                {education.startDate ? displayMonthYear(education.startDate) : ''} - {education.endDate ? displayMonthYear(education.endDate) : 'Present'}
                            </Tag>
                            {editable ? (
                                <Button
                                    theme='solid'
                                    type='primary'
                                    onClick={() => edit(education)}
                                    icon={<IconEdit />}
                                />
                            ) : undefined}
                            {!education.fromParent && editable ? (
                                <Button
                                    type='tertiary'
                                    className='no-bg-button'
                                    onClick={() => deleteExperience(education)}
                                    icon={<IconDelete />}
                                />
                            ) : undefined}
                        </Space>
                    </div>
                </div>
            </Card>
        );
    };

    const createNew = () => {
        setExperienceSelected({ });
        setExperienceModalVisible(true);
    };

    const edit = (experience) => {
        if (experience.fromParent) {
            if (type === 'Experience') {
                useMentorProfileStore.setState((state) => {
                    state.mentorInfoModalVisible = true;
                });
            } else if (type === 'Education') {
                useMenteeProfileStore.setState((state) => {
                    state.menteeInfoModalVisible = true;
                });
            }
        } else {
            setExperienceSelected(experience);
            setExperienceModalVisible(true);
        }
    };

    const deleteExperience = (experience) => {
        Modal.confirm({
            title: `Delete ${type}`,
            content: `Are you sure you want to delete this ${type}?`,
            onOk: async () => {
                try {
                    await deleteEntitySelf(type, experience.id)().send();
                    Toast.success(`${type} deleted successfully!`);
                    init();
                } catch (error) {
                    Toast.error(`Failed to delete ${type}`);
                }
            },
            okText: 'OK',
            cancelText: 'Cancel',
        });
    };

    const init = async () => {
        if (userId) {
            setLoading(true);
            const experienceResult = await getEntityPage(type)({
                'page': 1,
                'limit': 20,
                'filter.userId': userId,
            }).send();
            let experience = experienceResult.data;
            if (type === 'Education') {
                setFormMetadata(educationFormMetadata);
                setValidate(() => educationValidate);
                let menteeEntity: any = mentee;
                // if (!menteeEntity) {
                //     const menteeResult = await getEntityPage('Mentee')({
                //         'page': 1,
                //         'limit': 1,
                //         'filter.userId': userId,
                //     }).send();
                //     menteeEntity = menteeResult.data.length > 0 ? menteeResult.data[0] : undefined;
                // }
                if (menteeEntity) {
                    const menteeExperience = {
                        school: menteeEntity.school,
                        degree: menteeEntity.degree,
                        major: menteeEntity.major,
                        endDate: menteeEntity.graduateAt,
                        fromParent: true,
                    };
                    experience = [ menteeExperience, ...experience ];
                }
            } else if (type === 'Experience') {
                setFormMetadata(experienceFormMetadata);
                setValidate(() => experienceValidate);
                let mentorEntity: any = mentor;
                // if (!mentorEntity) {
                //     const mentorResult = await getEntityPage('Mentor')({
                //         'page': 1,
                //         'limit': 1,
                //         'filter.userId': userId,
                //     }).send();
                //     mentorEntity = mentorResult.data.length > 0 ? mentorResult.data[0] : undefined;
                // }
                if (mentorEntity) {
                    const mentorExperience = {
                        company: mentorEntity.company,
                        jobTitle: mentorEntity.jobTitle,
                        jobType: mentorEntity.jobType,
                        startDate: mentorEntity.entryDate,
                        fromParent: true,
                    };
                    experience = [ mentorExperience, ...experience ];
                }
            }
            setLoading(false);
            setData(experience);
        }
    };

    const handleSubmit = (values) => {
        // console.log(values);
        if (!values.endDate) {
            values.endDate = null;
        }
        setSaving(true);
        values.userId = userId;
        const request =
              values.id && values.id > 0
                  ? updateEntitySelf(type)(values)
                  : createEntitySelf(type)(values);
        request.send().then(() => {
            Toast.success(`${type} Saved Successfully!`);
            setSaving(false);
            setExperienceModalVisible(false);
            init();
        });
    };

    useEffect(() => {
        init();
    }, [ type, userId, mentor, mentee ]);

    return (
        <>
            <Space vertical align='start' className='w-100'>
                <div className='flex-space-between'>
                    <Title heading={4}>{type}</Title>
                    {editable ? (
                        <Button
                            theme='solid'
                            type='primary'
                            onClick={createNew}
                            icon={<IconPlus />}
                        />
                    ) : undefined}

                </div>
                <Card className='w-100'>
                    <List
                        className='w-100'
                        dataSource={data}
                        loading={loading}
                        emptyContent={`No ${type} yet.`}
                        renderItem={item => (
                            <List.Item
                                style={{ paddingLeft: '0', paddingRight: '0' }}
                            >
                                {type === 'Experience' ? renderExperience(item) : undefined}
                                {type === 'Education' ? renderEducation(item) : undefined}
                            </List.Item>
                        )}
                    />
                </Card>
            </Space>
            <Modal
                title={type}
                fullScreen
                visible={experienceModalVisible}
                footer={<></>}
                onCancel={() => setExperienceModalVisible(false)}
            >
                <div style={{ height: '78vh', overflow: 'auto' }}>
                    <div className='content-container'>
                        <FormBuilder
                            fieldConfigs={formMetadata}
                            initEntity={experienceSelected}
                            handleSubmit={handleSubmit}
                            validateFields={validate}
                            saving={saving}
                        />
                    </div>
                </div>

            </Modal>
        </>

    );
};

export default ExperienceComponent;