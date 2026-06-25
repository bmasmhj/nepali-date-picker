import React, { useState, useRef, useEffect } from 'react';

export interface PopoverProps {
  opened?: boolean;
  onChange?: (opened: boolean) => void;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end';
  withArrow?: boolean;
  shadow?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

interface PopoverContextType {
  opened: boolean;
  setOpened: (opened: boolean) => void;
}

const PopoverContext = React.createContext<PopoverContextType | null>(null);

export function Popover({ opened: controlledOpened, onChange, position = 'bottom', withArrow = false, shadow = 'md', children }: PopoverProps) {
  const [internalOpened, setInternalOpened] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledOpened !== undefined;
  const opened = isControlled ? controlledOpened : internalOpened;
  const setOpened = (value: boolean) => {
    if (isControlled) {
      onChange?.(value);
    } else {
      setInternalOpened(value);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        opened &&
        targetRef.current &&
        dropdownRef.current &&
        !targetRef.current.contains(event.target as Node) &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpened(false);
      }
    };

    if (opened) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [opened]);

  const childrenArray = React.Children.toArray(children);
  let targetChild: React.ReactNode = null;
  let dropdownChild: React.ReactNode = null;

  React.Children.forEach(children, (child: any) => {
    if (React.isValidElement(child)) {
      if (child.type === Target) {
        targetChild = child;
      } else if (child.type === Dropdown) {
        dropdownChild = child;
      }
    }
  });

  return (
    <PopoverContext.Provider value={{ opened, setOpened }}>
      <div className="nepalidpck-popover-wrapper">
        <div ref={targetRef} className="nepalidpck-popover-target">
          {targetChild}
        </div>
        {opened && (
          <div
            ref={dropdownRef}
            className={`nepalidpck-popover-dropdown nepalidpck-popover-position-${position}`}
          >
            {dropdownChild}
          </div>
        )}
      </div>
    </PopoverContext.Provider>
  );
}

function Target({ children }: { children: React.ReactNode }) {
  const context = React.useContext(PopoverContext);
  if (!context) throw new Error('Popover.Target must be used within Popover');

  return <>{children}</>;
}

function Dropdown({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`nepalidpck-popover-content ${className}`}>{children}</div>;
}

Popover.Target = Target;
Popover.Dropdown = Dropdown;

export default Popover;
