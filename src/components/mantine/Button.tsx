import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'filled' | 'light' | 'outline' | 'subtle' | 'transparent' | 'gradient';
  color?: 'default' | 'blue' | 'red' | 'green' | 'yellow' | 'gray';
  leftSection?: React.ReactNode;
  rightSection?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Button({
  size = 'md',
  variant = 'filled',
  color = 'blue',
  leftSection,
  rightSection,
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`
        nepalidpck-button nepalidpck-button-size-${size} nepalidpck-button-variant-${variant} nepalidpck-button-color-${color}
        ${fullWidth ? 'nepalidpck-button-full-width' : ''}
        ${props.disabled ? 'nepalidpck-opacity-50 nepalidpck-cursor-not-allowed' : 'nepalidpck-cursor-pointer'}
        ${className}
      `}
    >
      {leftSection && <span className="nepalidpck-button-left-section">{leftSection}</span>}
      {children}
      {rightSection && <span className="nepalidpck-button-right-section">{rightSection}</span>}
    </button>
  );
}

export default Button;
