import React from 'react';

export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  description?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  rightSection?: React.ReactNode;
  leftSection?: React.ReactNode;
  className?: string;
}

export function TextInput({
  label,
  error,
  description,
  size = 'md',
  rightSection,
  leftSection,
  className = '',
  ...props
}: TextInputProps) {
  return (
    <div className={`nepalidpck-textinput-wrapper ${className}`}>
      {label && (
        <label className="nepalidpck-textinput-label">
          {label}
        </label>
      )}
      {description && (
        <p className="nepalidpck-textinput-description">{description}</p>
      )}
      <div className="nepalidpck-textinput-container">
        {leftSection && (
          <div className="nepalidpck-textinput-left-section">
            {leftSection}
          </div>
        )}
        <input
          {...props}
          className={`
            nepalidpck-textinput-input nepalidpck-textinput-size-${size}
            ${error ? 'nepalidpck-textinput-input-error' : ''}
            ${leftSection ? 'nepalidpck-textinput-input-with-left' : ''}
            ${rightSection ? 'nepalidpck-textinput-input-with-right' : ''}
            ${props.disabled ? 'nepalidpck-opacity-50 nepalidpck-cursor-not-allowed' : ''}
          `}
        />
        {rightSection && (
          <div className="nepalidpck-textinput-right-section">
            {rightSection}
          </div>
        )}
      </div>
      {error && (
        <p className="nepalidpck-textinput-error">{error}</p>
      )}
    </div>
  );
}

export default TextInput;
