import { useNavigate, useSearchParams } from 'react-router-dom';
import useSignUpStore from '@/store/signUpStore';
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
            useSignUpStore.setState((state) => {
                state.loading = false;
            });
            if (user.mentorId) {
                if (user.mentorActive) {
                    navigate('/mentor');
                } else {
                    navigate('/mentor/review');
                }
            } else {
                navigate('/profile?openEdit=1');
            }
        });
    }, []);

    return (<></>);
};

export default ExternalCallback;
