import { Avatar } from '@douyinfe/semi-ui';

const UserAvatar = ({ user }) => {
    return user && user.avatarId ? (
        <Avatar
            size='default'
            src={`${import.meta.env.VITE_APP_BASE_API}/file/azure/${user?.avatarId}`}
        />
    ) : (
        <Avatar size='default'>
            {user?.firstName?.charAt(0)}
        </Avatar>
    );
};

export default UserAvatar;