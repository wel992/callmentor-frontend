import { MouseEvent, ReactNode } from 'react';

export interface IMobileNavigationProps {
  navigations: {
    itemKey?: string | number;
    text?: ReactNode;
    icon?: ReactNode;
    path?: string;
    className?: string;
    onClick?: (e: MouseEvent<HTMLElement>) => void;
  }[];
}
