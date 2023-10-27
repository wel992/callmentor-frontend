import { Col, Row } from "@douyinfe/semi-ui";
import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import naviStyle from "./m_navi.module.scss";
import type { IMobileNavigationProps } from "@/components/navigation_fixed/m_navi_type";

const { colContentArea } = naviStyle;

const MobileNavigation: FC<IMobileNavigationProps> = ({ navigations }) => {
    const navigate = useNavigate();

    return (
        <Row>
            {navigations.map(({ itemKey, icon, text, path }) => (
                <Col span={24 / navigations.length} key={itemKey}>
                    <div
                        className={colContentArea}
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
