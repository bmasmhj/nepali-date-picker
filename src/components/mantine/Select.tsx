import React, { useState, useRef, useEffect } from 'react';

export interface SelectProps {
  data: Array<{ label: string; value: string } | string>;
  value?: string;
  onChange?: (value: string | null) => void;
  placeholder?: string;
  label?: string;
  description?: string;
  error?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  disabled?: boolean;
  clearable?: boolean;
}

export function Select({
  data,
  value,
  onChange,
  placeholder = 'Select option',
  label,
  description,
  error,
  size = 'md',
  className = '',
  disabled = false,
  clearable = false,
}: SelectProps) {
  const [opened, setOpened] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setOpened(false);
      }
    };

    if (opened) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [opened]);

  const normalizedData = data.map((item) =>
    typeof item === 'string' ? { label: item, value: item } : item
  );

  const selectedItem = normalizedData.find((item) => item.value === value);

  const handleSelect = (selectedValue: string) => {
    onChange?.(selectedValue);
    setOpened(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(null);
  };

  return (
    <div className={`nepalidpck-select-wrapper ${className}`} ref={selectRef}>
      {label && (
        <label className="nepalidpck-select-label">
          {label}
        </label>
      )}
      {description && (
        <p className="nepalidpck-select-description">{description}</p>
      )}
      <div className="nepalidpck-select-container">
        <button
          type="button"
          onClick={() => !disabled && setOpened(!opened)}
          disabled={disabled}
          className={`
            nepalidpck-select-button nepalidpck-select-size-${size}
            ${error ? 'nepalidpck-select-button-error' : ''}
            ${disabled ? 'nepalidpck-opacity-50 nepalidpck-cursor-not-allowed' : 'nepalidpck-cursor-pointer'}
          `}
        >
          <span className={selectedItem ? '' : 'nepalidpck-select-value-placeholder'}>
            {selectedItem ? selectedItem.label : placeholder}
          </span>
          <div className="nepalidpck-select-actions">
            {clearable && selectedItem && (
              <span
                onClick={handleClear}
                className="nepalidpck-select-clear"
              >
                ×
              </span>
            )}
            <svg
              className={`nepalidpck-select-arrow ${opened ? 'nepalidpck-select-arrow-rotated' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>
        {opened && (
          <div className="nepalidpck-select-dropdown">
            {normalizedData.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => handleSelect(item.value)}
                className={`
                  nepalidpck-select-option
                  ${value === item.value ? 'nepalidpck-select-option-selected' : ''}
                `}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="nepalidpck-select-error">{error}</p>}
    </div>
  );
}

export default Select;
