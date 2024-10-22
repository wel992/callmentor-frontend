import useMentorReviewStore from '@/store/mentorReviewStore';
import { useEffect, useState } from 'react';
import MentorReviewUploading from '@/views/mentor/mentor-review/mentor-review-uploading';
import MentorReviewReviewing from '@/views/mentor/mentor-review/mentor-review-reviewing';
import MentorReviewTraining from '@/views/mentor/mentor-review/mentor-review-training';
import MentorReviewPayout from '@/views/mentor/mentor-review/mentor-review-payout';
import MentorReviewDone from '@/views/mentor/mentor-review/mentor-review-done';
import { getEntitySelf, getEntityPage } from '@/api/models/generalEntity';
import MentorReviewAvailability from '@/views/mentor/mentor-review/mentor-review-availability';
import RegistrationPanel from '@/components/registrationPanel';
import useRegistrationPanelStore from '@/store/components/registrationPanelStore';
import Cookies from 'js-cookie';


const MentorReview = () => {
    const [ showSteps, setShowSteps ] = useState(true);
    useEffect(() => {
        setShowSteps(!(Cookies.get('show_registration_steps') === 'false'));
        useRegistrationPanelStore.setState((state) => {
            state.loading = true;
        });
        getEntityPage('MentorStatus')({
            page: 1,
            limit: 1000,
        }).send().then((statusesResult) => {
            getEntitySelf('MentorReview', -1)().send().then((mentorReview) => {
                useMentorReviewStore.setState((state) => {
                    state.mentorStatuses = statusesResult.data;
                    state.mentorReview = mentorReview;
                });
                useRegistrationPanelStore.setState((state) => {
                    const steps = statusesResult.data.map((status) => {
                        let content = <></>;
                        switch (status.name) {
                        case 'Profiling':
                            content = <MentorReviewUploading />;
                            break;
                        case 'Reviewing':
                            content = <MentorReviewReviewing />;
                            break;
                        case 'Training':
                            content = <MentorReviewTraining />;
                            break;
                        case 'Adding Availability':
                            content = <MentorReviewAvailability />;
                            break;
                        case 'Linking Payout':
                            content = <MentorReviewPayout />;
                            break;
                        case 'Done':
                            content = <MentorReviewDone />;
                            break;
                        default:
                            content = <></>;
                        }
                        return { ...status, content };
                    });
                    state.steps = steps;
                    state.currentStep = statusesResult.data.findIndex(s => s.id === mentorReview.mentor.mentorStatusId);
                    state.loading = false;
                });
            });
        });
    }, []);

    return <RegistrationPanel title={'Be Mentor'} showSteps={showSteps} />;
};

export default MentorReview;