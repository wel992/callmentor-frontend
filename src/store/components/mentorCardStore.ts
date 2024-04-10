import { Mentor, MentorCardData } from '@/models/mentor';

export const mentorToMentorCardData = (mentor?: Mentor, isHorizontal = false): MentorCardData | undefined => {
    const jobTitle = mentor?.jobTitle?.map(jobTitle => jobTitle.name).join(', ');
    return mentor ? {
        id: mentor.id,
        name: `${mentor.user?.firstName} ${mentor.user?.lastName}`,
        jobTitle: jobTitle,
        company: mentor.company,
        location: `${mentor.location?.city}`,
        tags: mentor.service?.map(service => service.serviceType?.name || '') || [],
        coverSrc: mentor.user?.avatarId ? `${import.meta.env.VITE_APP_BASE_API}/file/azure/${mentor.user?.avatarId}` : '/icon.jpeg',
        coverAlt: `avatar-mentor-${mentor.id}`,
        isHorizontal,
        description: mentor.description,
    } : undefined;
};