import { Col, Nav, Row } from '@douyinfe/semi-ui';
import { useNavigate } from 'react-router-dom';

const Navigation = ({ navigations, mode = 'desktop' }) => {
    const navigate = useNavigate();

    const col = 24 / navigations.length;

    const addOnClick = (navItems) => {
        for (const navItem of navItems) {
            navItem.onClick = () => {
                navigate(navItem.path);
            };
            if (navItem.items) {
                addOnClick(navItem.items);
            }
        }
    };

    addOnClick(navigations);

    return mode === 'desktop'
        ? (
            <Nav
                mode='horizontal'
                style={{ height: '100%', border: 'none' }}
                defaultOpenKeys={['home']}
                items={navigations}
            >
                <Nav.Footer collapseButton={false} />
            </Nav>
        )
        : (
            <Row style={{ width: '100%' }}>
                {navigations.map(nav => (
                    <Col
                        span={col}
                        key={nav.itemKey}
                        style={{ textAlign: 'center' }}
                        onClick={nav.onClick}
                    >
                        {nav.icon}
                        {nav.text}
                    </Col>
                ))}
            </Row>
        );
};

export default Navigation;
