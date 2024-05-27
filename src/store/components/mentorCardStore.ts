import { Mentor, MentorCardData } from '@/models/mentor';

export const mentorToMentorCardData = (mentor?: Mentor, isHorizontal = false, hasLink = true): MentorCardData | undefined => {
    const jobTitle = mentor?.jobTitle;
    return mentor ? {
        id: mentor.id,
        name: `${mentor.user?.firstName} ${mentor.user?.lastName}`,
        jobTitle: jobTitle,
        company: mentor.company,
        location: `${mentor.location?.city}`,
        services: mentor.service?.sort((a, b) => (a.serviceType?.order || 0) - (b.serviceType?.order || 0)).map(service => service.serviceType?.name || '') || [],
        expertises: mentor.expertise?.map(expertise => expertise.name || '') || [],
        coverSrc: mentor.user?.avatarId ? `${import.meta.env.VITE_APP_BASE_API}/file/azure/${mentor.user?.avatarId}` : '/icon.png',
        coverAlt: `avatar-mentor-${mentor.id}`,
        isHorizontal,
        hasLink,
        ifProvideReferral: mentor.ifProvideReferral,
    } : undefined;
};