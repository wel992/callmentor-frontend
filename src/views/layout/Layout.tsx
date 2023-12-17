import {
    IconCalendar,
    IconHome,
    IconSearch,
    IconSize,
    IconUser,
    IconUserGroup,
} from '@douyinfe/semi-icons';
import {
    Avatar,
    Divider,
    Layout as SemiLayout,
    Nav,
    Typography,
    Dropdown,
    AutoComplete,
    Button,
    DatePicker,
} from '@douyinfe/semi-ui';
import { Outlet, createSearchParams, useNavigate } from 'react-router-dom';
import type { FC } from 'react';
import layoutStyle from './layout.module.scss';
import MobileNavigation from './parts/navigation/MobileNavigation';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import cn from 'classnames';
import { useLayoutStateStore } from '@/store/layout-store';
import { setDate, setSearchInput, useSearchAndDateRangeStateStore } from '@/store/search-date-range-bar-store';
// import Dropdown from '../../components/Dropdown_CM_ForTestEslint';

const {
    layoutWrapper,
    showOnlyDesktop,
    showOnlyMobile,
    mainContainer,
    mobileFooterNav,
    layoutContentSemi,
    desktopFooterContent,
    navItem,
    itemChildren,
    desktopFooter,
    desktopNav,
    desktopHeaderNav,
    desktopFooterNav,
    navIcons,
    navContent,
    navLogo,
    layoutDatePicker,
} = layoutStyle;

const { Header, Footer, Content } = SemiLayout;

const { Title } = Typography;

const currentYear = new Date().getFullYear();

const desktopNavigations = () => {
    const iconClassName = cn('color-primary', navIcons);
    const iconSize: IconSize = 'large' as const;

    return [
        {
            itemKey: 'home',
            text: <Text strong>Home</Text>,
            icon: <IconHome className={iconClassName} size={iconSize} />,
            path: '/',
        },
        {
            itemKey: 'booking list',
            text: <Text strong>Booking List</Text>,
            icon: <IconCalendar className={iconClassName} size={iconSize} />,
            path: '/events',
        },
        {
            itemKey: 'myAppointment',
            text: <Text strong>My Appointment</Text>,
            icon: <IconUserGroup className={iconClassName} size={iconSize} />,
            path: '/aboutUs',
        },
    ];
};

const mobileNavigations = () => {
    const iconClassName = 'color-primary' as const;
    const iconSize = 'extra-large' as const;

    return [
        {
            itemKey: 'home',
            text: <Title heading={6}>Home</Title>,
            icon: <IconHome className={iconClassName} size={iconSize} />,
            path: '/',
        },
        {
            itemKey: 'events',
            text: <Title heading={6}>Bookings</Title>,
            icon: <IconCalendar className={iconClassName} size={iconSize} />,
            path: '/events',
        },
        {
            itemKey: 'profile',
            // text: <Title heading={6}>Me</Title>,
            text: <Title heading={6}>Me</Title>,
            icon: <IconUser className={iconClassName} size={iconSize} />,
            path: '/profile',
        },
    ];
};


const Layout: FC = () => {
    const navigate = useNavigate();
    const { showSearchBarAndDatePicker } = useLayoutStateStore();
    const { searchInput, searchAutoCompleteData, startDate, endDate } = useSearchAndDateRangeStateStore();

    const handleSubmitSearchStrAndDates = () => {
        navigate({ pathname: '/search-result', search: `${createSearchParams({ 'search-str': searchInput, 'start-date': `${startDate}`, 'end-date': `${endDate}` })}` });
    };

    return (
        <SemiLayout className={cn(layoutWrapper)}>
            <Header className={cn(showOnlyDesktop)}>
                <Nav mode='horizontal' className={desktopNav}>
                    <Nav.Header className={desktopHeaderNav}>
                        <Title heading={5} className={cn(navLogo)} onClick={() => navigate('/')}>Mock Interview</Title>
                        {
                            showSearchBarAndDatePicker
                                ? <AutoComplete
                                    value={searchInput}
                                    prefix={<IconSearch size='large' />}
                                    showClear
                                    suffix={
                                        <DatePicker
                                            type='dateRange'
                                            className={cn(layoutDatePicker)}
                                            // value={[ new Date(startDate), new Date(endDate) ]}
                                            onChange={(dates) => {
                                                const [ start, end ] = dates as Date[];
                                                setDate(start, end);
                                            }}
                                            triggerRender={() => (
                                                <IconCalendar
                                                    size='large'
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            )}
                                        />
                                    }
                                    onKeyDown={ev => ev.key === 'Enter' && handleSubmitSearchStrAndDates()}
                                    onChange={(value => setSearchInput((value as string)))}
                                    autoFocus={undefined as unknown as boolean}
                                    data={searchAutoCompleteData}
                                    placeholder='Mentor Name, Company, Industries, Locations'
                                />
                                : null
                        }
                    </Nav.Header>
                    <Nav.Footer className={desktopFooterNav}>
                        <div className={cn(navContent)}>
                            {desktopNavigations().map(({ text, icon, itemKey, path }) => (
                                <div
                                    key={`${itemKey}`}
                                    className={navItem}
                                    onClick={() => navigate(path)}
                                >
                                    <div className={itemChildren}>
                                        {icon}
                                        {text}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Dropdown
                            render={
                                <Dropdown.Menu>
                                    <Dropdown.Item>Login</Dropdown.Item>
                                    {/* <Dropdown.Item>My Profile</Dropdown.Item> */}
                                    {/* <Dropdown.Item>Booking History</Dropdown.Item> */}
                                    {/* <Dropdown.Item>Log out</Dropdown.Item> */}
                                </Dropdown.Menu>
                            }
                        >
                            <Avatar size='small'>
                                <div>A</div>
                            </Avatar>
                        </Dropdown>
                    </Nav.Footer>
                </Nav>
            </Header>
            <Content className={cn(layoutContentSemi)}>
                <div className={mainContainer}>
                    <Outlet />
                </div>
            </Content>
            <Footer>
                <div className={cn(showOnlyMobile, mobileFooterNav)}>
                    <div>
                        <MobileNavigation navigations={mobileNavigations()} />
                    </div>
                </div>

                <div className={cn(showOnlyDesktop, desktopFooter)}>
                    <Divider />
                    <div className={desktopFooterContent}>
      &nbsp;&nbsp; Copyright © 2023-
                        {currentYear} Werbiger. All Rights Reserved.
                    </div>
                </div>
            </Footer>
        </SemiLayout>
    );
};


export default Layout;
