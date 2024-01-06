import { Col, Row } from '@douyinfe/semi-ui';
import type { FC, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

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
        <Row className='w-100'>
            {navigations.map(({ itemKey, icon, text, path }) => (
                <Col span={24 / navigations.length} key={itemKey}>
                    <div
                        style={{ textAlign: 'center' }}
                        onClick={() => {
                            navigate(path as string);
                        }}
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
