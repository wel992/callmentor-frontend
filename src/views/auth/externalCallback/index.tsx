import { useNavigate, useSearchParams } from 'react-router-dom';
import Cookies from 'js-cookie';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';
import { useEffect } from 'react';

const ExternalCallback = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    useEffect(() => {
        Cookies.set('token', searchParams.get('token'), { expires: new Date('2100-01-01T00:00Z') });
        setSocketStore();
        fetchCurrentUser().then((user) => {
            if (user.mentorId) {
                if (user.mentorActive) {
                    window.location.href = '/#/mentor';
                } else {
                    window.location.href = '/#/mentor/review';
                }
            } else {
                window.location.href = `/#/${Cookies.get('redirectUrl')}` || '/';
            }
        });
    }, []);

    return (<></>);
};

export default ExternalCallback;
