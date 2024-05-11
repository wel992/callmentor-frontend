import { Mentee, MenteeCardData } from '@/models/mentee';

export const menteeToMenteeCardData = (mentee?: Mentee, isHorizontal = false, hasLink = true): MenteeCardData | undefined => {
    return mentee ? {
        id: mentee.id,
        name: `${mentee.user?.firstName} ${mentee.user?.lastName}`,
        school: mentee.school?.name,
        degree: mentee.degree?.name,
        coverSrc: mentee.user?.avatarId ? `${import.meta.env.VITE_APP_BASE_API}/file/azure/${mentee.user?.avatarId}` : '/icon.jpeg',
        coverAlt: `avatar-mentee-${mentee.id}`,
        isHorizontal,
        hasLink,
    } : undefined;
};