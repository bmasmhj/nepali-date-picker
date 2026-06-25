import React from 'react';

export interface ActionIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'filled' | 'light' | 'outline' | 'subtle' | 'transparent' | 'gradient';
  color?: 'default' | 'blue' | 'red' | 'green' | 'yellow' | 'gray';
  children: React.ReactNode;
  className?: string;
}

export function ActionIcon({
  size = 'md',
  variant = 'default',
  color = 'default',
  className = '',
  children,
  ...props
}: ActionIconProps) {
  return (
    <button
      {...props}
      className={`
        nepalidpck-actionicon nepalidpck-actionicon-size-${size} nepalidpck-actionicon-variant-${variant}
        ${props.disabled ? 'nepalidpck-opacity-50 nepalidpck-cursor-not-allowed' : 'nepalidpck-cursor-pointer'}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default ActionIcon;
