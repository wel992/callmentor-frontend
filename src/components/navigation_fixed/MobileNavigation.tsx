import { Col, Row } from '@douyinfe/semi-ui';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { IMobileNavigationProps } from '@/components/navigation_fixed/m_navi_type';

import naviStyle from './m_navi.module.scss';
const { colContentArea } = naviStyle;

const MobileNavigation: FC<IMobileNavigationProps> = ({ navigations }) => {
    const navigate = useNavigate();
    return (
        <Row>
            {navigations.map(({ itemKey, icon, text, path }) => (
                <Col span={24 / navigations.length} key={itemKey}>
                    <div
                        onClick={() => {
                            navigate(path as string);
                        }}
                        className={colContentArea}
                    >
                        {icon}
                        {text}
                    </div>
                </Col>
            ))}
        </Row>
    );
};

export default MobileNavigation;
