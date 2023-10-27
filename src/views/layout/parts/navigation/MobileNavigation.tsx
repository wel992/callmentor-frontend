import { Col, Row } from '@douyinfe/semi-ui';
import { FC, MouseEvent, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import naviStyle from './m_navi.module.scss';
const { colContentArea } = naviStyle;

interface IMobileNavigationProps {
  navigations: {
    itemKey?: string | number;
    text?: ReactNode;
    icon?: ReactNode;
    path?: string;
    className?: string;
    //   onClick?: (e: MouseEvent<HTMLElement>) => void;
  }[];
}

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
