import { Mentor, MentorBriefInfo, MentorCardData } from '@/models/mentor';

export const mentorBriefInfoToMentorCardData = (
    mentorBriefInfo: MentorBriefInfo,
    isHorizontal = false,
): MentorCardData => {
    const {
        id,
        firstName,
        lastName,
        jobTitle,
        company,
        location,
        avatarSrc,
        services,
    } = mentorBriefInfo;
    return {
        id,
        name: `${firstName} ${lastName}`,
        jobTitle: `${jobTitle} @ ${company}`,
        location,
        tags: services,
        coverSrc: avatarSrc,
        coverAlt: `avatar-mentor-${id}`,
        isHorizontal,
    };
};

export const mentorToMentorCardData = (mentor?: Mentor, isHorizontal = false): MentorCardData | undefined => {
    return mentor ? {
        id: mentor.id,
        name: `${mentor.user?.firstName} ${mentor.user?.lastName}`,
        jobTitle: `${mentor.jobTitle?.name} @ ${mentor.company?.name}`,
        location: `${mentor.location?.city}`,
        tags: mentor.services?.map(service => service.serviceType?.name || '') || [],
        coverSrc: mentor.user?.avatar?.location,
        coverAlt: `avatar-mentor-${mentor.id}`,
        isHorizontal,
    } : undefined;
};