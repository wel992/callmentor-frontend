import { Mentee, MenteeCardData } from '@/models/mentee';

export const menteeToMenteeCardData = (mentee?: Mentee, isHorizontal = false): MenteeCardData | undefined => {
    return mentee ? {
        id: mentee.id,
        name: `${mentee.user?.firstName} ${mentee.user?.lastName}`,
        school: mentee.school?.name,
        degree: mentee.degree?.name,
        coverSrc: mentee.user?.avatar?.location,
        coverAlt: `avatar-mentee-${mentee.id}`,
        isHorizontal,
    } : undefined;
};