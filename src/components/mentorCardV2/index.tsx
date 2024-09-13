import { MentorCardData } from '@/models/mentor';
import { FC } from 'react';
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
        <div style={{ width: '284px', height: '436px', position: 'relative', background: 'white', boxShadow: '0px 1px 1px #A7A9B0', borderRadius: '20px', overflow: 'hidden', border: '0.25px #E6E7EA solid' }} onClick={handleClickCard}>
            <img style={{ width: '260px', height: '240px', left: '12px', top: '12px', position: 'absolute', borderRadius: '16px', objectFit: 'cover' }} src={coverSrc} />
            <div style={{ width: '260px', height: '60px', left: '12px', top: '260px', position: 'absolute' }}>
                <Text style={{ width: '180px', left: '0px', top: '0px', position: 'absolute', color: 'black', fontSize: '16px', fontFamily: 'Inter', fontWeight: 700, lineHeight: '24px', wordWrap: 'break-word' }} ellipsis={{ rows: 1 }}>{name}</Text>
                <div style={{ width: '70px', height: '18px', left: '190px', top: '3px', position: 'absolute' }}>
                    <Text style={{ left: '18px', top: '1px', position: 'absolute', color: '#6B6D75', fontSize: '14px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word' }} ellipsis={{ rows: 1 }}>{location}</Text>
                    <div style={{ width: '18px', height: '18px', left: '0px', top: '0px', position: 'absolute', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', display: 'inline-flex' }}>
                        <img style={{ height: '15px' }} src='/mentorCard/location-on.svg' />
                    </div>
                </div>
                <div style={{ width: '259px', height: '32px', left: '0px', top: '28px', position: 'absolute' }}>
                    <Text style={{ width: '235px', left: '24px', top: '0px', position: 'absolute', color: 'black', fontSize: '14px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word' }} ellipsis={{ rows: 2 }}>{jobTitle} at {company} </Text>
                    <div style={{ width: '18px', height: '18px', left: '0px', top: '0px', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex' }}>
                        <img style={{ width: '14.25px', height: '13.50px' }} src='/mentorCard/work-outline.svg' />
                    </div>
                </div>
            </div>
            <div style={{ width: '260px', height: '92px', left: '11px', top: '332px', position: 'absolute' }}>
                <div style={{ width: '260px', height: '92px', left: '0px', top: '0px', position: 'absolute', background: '#F9F9F9', borderRadius: '12px', border: '0.50px #C6C8CD solid' }} />
                <div style={{ width: '106px', height: '76px', left: '12px', top: '8px', position: 'absolute' }}>
                    <div style={{ left: '3px', top: '0px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 700, lineHeight: '16px', wordWrap: 'break-word' }}>Services Provide:</div>
                    <div style={{ width: '106px', height: '16px', left: '0px', top: '40px', position: 'absolute', opacity: services.length >= 2 ? '1' : '0' }}>
                        <Text style={{ width: '90px', left: '19px', top: '0px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word' }} ellipsis={{ rows: 1 }}>
                            {services.length >= 2 ? services[1] : ''}
                        </Text>
                        <div style={{ width: '16px', height: '16px', left: '0px', top: '3.5px', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex' }}>
                            <img style={{ width: '11.73px', height: '8.93px' }} src='/mentorCard/check.svg' />
                        </div>
                    </div>
                    <div style={{ width: '106px', height: '16px', left: '0px', top: '60px', position: 'absolute', opacity: services.length >= 3 ? '1' : '0' }}>
                        <Text style={{ width: '90px', left: '19px', top: '0px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word' }} ellipsis={{ rows: 1 }}>
                            {services.length >= 3 ? services[2] : ''}
                        </Text>
                        <div style={{ width: '16px', height: '16px', left: '0px', top: '3.5px', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex' }}>
                            <img style={{ width: '11.73px', height: '8.93px' }} src='/mentorCard/check.svg' />
                        </div>
                    </div>
                    <div style={{ width: '106px', height: '16px', left: '0px', top: '20px', position: 'absolute', opacity: services.length >= 1 ? '1' : '0' }}>
                        <Text style={{ width: '90px', left: '19px', top: '0px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word' }} ellipsis={{ rows: 1 }}>
                            {services.length >= 1 ? services[0] : ''}
                        </Text>
                        <div style={{ width: '16px', height: '16px', left: '0px', top: '3.5px', position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex' }}>
                            <img style={{ width: '11.73px', height: '8.93px' }} src='/mentorCard/check.svg' />
                        </div>
                    </div>
                </div>
                <div style={{ width: '106px', height: '76px', left: '142px', top: '8px', position: 'absolute' }}>
                    <div style={{ left: '0px', top: '0px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 700, lineHeight: '16px', wordWrap: 'break-word' }}>Experience:</div>
                    <div style={{ width: '106px', height: '56px', left: '0px', top: '20px', position: 'absolute' }}>
                        <Text style={{ width: '106px', left: '0px', top: '0px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word', opacity: expertises.length >= 1 ? '1' : '0' }} ellipsis={{ rows: 1 }}>{expertises.length >= 1 ? expertises[0] : ''}</Text>
                        <Text style={{ width: '106px', left: '0px', top: '20px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word', opacity: expertises.length >= 2 ? '1' : '0' }} ellipsis={{ rows: 1 }}>{expertises.length >= 2 ? expertises[1] : ''}</Text>
                        <Text style={{ width: '106px', left: '0px', top: '40px', position: 'absolute', color: 'black', fontSize: '12px', fontFamily: 'Inter', fontWeight: 400, lineHeight: '16px', wordWrap: 'break-word', opacity: expertises.length >= 3 ? '1' : '0' }} ellipsis={{ rows: 1 }}>{expertises.length >= 3 ? expertises[2] : ''}</Text>
                    </div>
                </div>
                <div style={{ width: '90px', height: '0px', left: '130px', top: '0px', position: 'absolute', transform: 'rotate(90deg)', transformOrigin: '0 0', border: '0.50px #C6C8CD solid' }} />
            </div>
            <div style={{ width: 56, height: 24, left: 210, top: 18, position: 'absolute', opacity: ifProvideReferral ? '1' : '0' }}>
                <div style={{ width: 56, height: 24, left: 0, top: 0, position: 'absolute', background: '#F9F9F9', boxShadow: '2px 2px 2px rgba(0, 0, 0, 0.25)', borderRadius: 8, border: '0.25px #A7A9B0 solid' }} />
                <div style={{ left: 8, position: 'absolute', color: 'black', fontSize: 12, fontFamily: 'Inter', fontWeight: '400', wordWrap: 'break-word' }}>Referral</div>
            </div>
        </div>

    );
};

export default MentorCardV2;