import React from 'react';

interface IconifyIconProps extends React.HTMLAttributes<HTMLElement> {
  icon: string;
  width?: string | number;
  height?: string | number;
  mode?: 'svg' | 'css';
  inline?: boolean;
  rotate?: string | number;
  flip?: string;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': IconifyIconProps;
    }
  }
}

export {};