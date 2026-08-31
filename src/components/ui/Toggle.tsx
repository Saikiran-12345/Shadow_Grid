import React from 'react';
import { cn } from '@/utils/cn';

export interface ToggleProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  isActive, 
  isDisabled,
  className,
  children,
  ...props 
}) => {
  const baseStyle = "transition-all duration-200 flex items-center justify-center";
  return (
    <div className={cn(baseStyle, className, isDisabled && "opacity-50 pointer-events-none")} {...props as any}>
      {children}
    </div>
  );
};

export const ToggleVariant0: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ToggleVariant1: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ToggleVariant2: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ToggleVariant3: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ToggleVariant4: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ToggleVariant5: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ToggleVariant6: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ToggleVariant7: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ToggleVariant8: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ToggleVariant9: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ToggleVariant10: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ToggleVariant11: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ToggleVariant12: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ToggleVariant13: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ToggleVariant14: React.FC<ToggleProps> = (props) => {
  return <Toggle {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
