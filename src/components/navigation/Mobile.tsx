import { Col, Nav, Row } from '@douyinfe/semi-ui';
import { FC, MouseEvent, ReactNode } from 'react';

import naviStyle from './navi.module.css';

interface INavigationProps {
  navigations: {
    itemKey?: string | number;
    text?: ReactNode;
    icon?: ReactNode;
    path?: string;
    className?: string;
    onClick?: (e: MouseEvent<HTMLElement>) => void;
  }[];
  mode?: 'desktop' | 'mobile';
}

const Mobile: FC<INavigationProps> = ({ navigations, mode = 'desktop' }) => {
    return (
        <Row>
            {navigations.map(nav => (
                <Col
                    // offset={(navigations.length + 1) * (24 / navigations.length)}
                    span={24 / navigations.length}
                    key={nav.itemKey}
                >
                    <div onClick={nav.onClick} className={naviStyle['col_content_area']}>
                        {nav.icon}
                        {nav.text}
                    </div>
                </Col>
            ))}
        </Row>
    );
};

export default Mobile;
