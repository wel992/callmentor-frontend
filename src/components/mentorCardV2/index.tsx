import { MentorCardData } from '@/models/mentor';
import { FC } from 'react';
import './index.css';
import { Typography } from '@douyinfe/semi-ui';
import { useNavigate } from 'react-router-dom';

const MentorCardV2: FC<MentorCardData> = ({
    id,
    coverSrc,
    coverAlt = 'example',
    name = 'Mentor Loading...',
    location,
    jobTitle,
    company,
    services = [],
    expertises = [],
    isHorizontal = false,
    hasLink = true,
    ifProvideReferral = false,
}) => {
    const { Text, Title } = Typography;

    const navigate = useNavigate();

    const handleClickCard = () => {
        !!id && id > 0 && navigate(`/mentor-profile/${id}`);
    };
    return (
        <div className='this-is-th-tthe-job-title-with-two-lines screen ' data-id='109:93' onClick={handleClickCard}>
            <img
                className='rectangle-4-HmKXxX'
                data-id='109:119'
                src={coverSrc}
                alt={coverAlt}
            />
            <div className='name-location-and-work-title-HmKXxX' data-id='109:162'>
                <Text className='dongjie-lin-xkiU6J headerheader-4en-semi-bold' data-id='109:123' ellipsis={{ rows: 1 }}>{name}</Text>
                <div className='location-xkiU6J' data-id='109:159'>
                    <Text className='calagry-ZunuKH headerheader-6en-regular' data-id='109:122' ellipsis={{ rows: 1 }}>{location}</Text><img
                        className='location_on-ZunuKH'
                        data-id='109:124'
                        src='/mentorCard/location-on.svg'
                        alt='location_on'
                    />
                </div>
                <div className='work-title-xkiU6J' data-id='109:132'>
                    <Text className='net-developer-at-1-k-BZcyRb headerheader-6en-regular' data-id='109:121' ellipsis={{ rows: 2 }}>{jobTitle} at {company}</Text><img
                        className='work_outline-BZcyRb'
                        data-id='109:160'
                        src='/mentorCard/work-outline.svg'
                        alt='work_outline'
                    />
                </div>
            </div>
            <div className='services-and-ex-HmKXxX' data-id='109:158'>
                <div className='rectangle-5-aYwio5' data-id='109:95' /><img
                    className='line-2-aYwio5'
                    data-id='109:104'
                    src='/mentorCard/line-2.svg'
                    alt='Line 2'
                />
                <div className='services-aYwio5 services' data-id='109:133'>
                    <div className='services-provide-Z15lNh' data-id='109:103'>Services Provide:</div>
                    <div className='group-5-Z15lNh' data-id='109:105'>
                        <div className='services-XHmGio services' style={{ opacity: services.length >= 1 ? '1' : '0' }}>
                            <Text className='free-session paragraphsmallen-regular' ellipsis={{ rows: 1 }}>{services.length >= 1 ? services[0] : ''}</Text>
                            <img
                                className='check'
                                data-id='109:108'
                                src='/mentorCard/check.svg'
                                alt='check'
                            />
                        </div>
                        <div className='services-YHY0xc services' style={{ opacity: services.length >= 2 ? '1' : '0' }}>
                            <Text className='mock-interview-txJzKa paragraphsmallen-regular' ellipsis={{ rows: 1 }}>{services.length >= 2 ? services[1] : ''}</Text><img
                                className='check'
                                data-id='109:111'
                                src='/mentorCard/check.svg'
                                alt='check'
                            />
                        </div>
                        <div className='services-N5kqX4 services' style={{ opacity: services.length >= 3 ? '1' : '0' }}>
                            <Text className='resume-review-LyEhno paragraphsmallen-regular' ellipsis={{ rows: 1 }}>{services.length >= 3 ? services[2] : ''}</Text><img
                                className='check'
                                data-id='109:114'
                                src='/mentorCard/check.svg'
                                alt='check'
                            />
                        </div>
                        <div className='services-AA3VxL services' style={{ opacity: services.length >= 4 ? '1' : '0' }}>
                            <Text className='free-session paragraphsmallen-regular' ellipsis={{ rows: 1 }}>{services.length >= 4 ? services[3] : ''}</Text><img
                                className='check'
                                data-id='109:117'
                                src='/mentorCard/check.svg'
                                alt='check'
                            />
                            <div className='x-GfA1xo x paragraphsmallen-regular' style={{ opacity: services.length >= 5 ? '1' : '0' }}>...</div>
                        </div>
                    </div>
                </div>
                <div className='experience-aYwio5 experience' data-id='109:137'>
                    <div className='experience-y5nbMx experience' data-id='109:138'>Experience:</div>
                    <div className='experience-each-y5nbMx' data-id='109:139'>
                        <Text className='business-develoment-ItJSwB paragraphsmallen-regular' ellipsis={{ rows: 1 }} style={{ opacity: expertises.length >= 1 ? '1' : '0' }}>{expertises.length >= 1 ? expertises[0] : ''}</Text>
                        <Text className='data-engineering-ItJSwB paragraphsmallen-regular' ellipsis={{ rows: 1 }} style={{ opacity: expertises.length >= 2 ? '1' : '0' }}>{expertises.length >= 2 ? expertises[1] : ''}</Text>
                        <Text className='data-science-ItJSwB data-science paragraphsmallen-regular' ellipsis={{ rows: 1 }} style={{ opacity: expertises.length >= 3 ? '1' : '0' }}>{expertises.length >= 3 ? expertises[2] : ''}</Text>
                        <Text className='data-science-GWeJWz data-science paragraphsmallen-regular' ellipsis={{ rows: 1 }} style={{ opacity: expertises.length >= 4 ? '1' : '0' }}>{expertises.length >= 4 ? expertises[3] : ''}</Text>
                        <div className='x-ItJSwB x paragraphsmallen-regular' style={{ opacity: expertises.length >= 5 ? '1' : '0' }}>...</div>
                    </div>
                </div>
            </div>
            <div className='referral-HmKXxX referral' style={{ opacity: ifProvideReferral ? '1' : '0' }}>
                <div className='rectangle-10-fXnGOB' data-id='122:4003' />
                <div className='referral-fXnGOB referral paragraphsmallen-regular' data-id='122:4004'>Referral</div>
            </div>
        </div>
    );
};

export default MentorCardV2;