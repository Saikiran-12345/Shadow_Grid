import React from 'react';
import { cn } from '@/utils/cn';

export interface SpinnerProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Spinner: React.FC<SpinnerProps> = ({ 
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

export const SpinnerVariant0: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const SpinnerVariant1: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const SpinnerVariant2: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const SpinnerVariant3: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const SpinnerVariant4: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const SpinnerVariant5: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const SpinnerVariant6: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const SpinnerVariant7: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const SpinnerVariant8: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const SpinnerVariant9: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const SpinnerVariant10: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const SpinnerVariant11: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const SpinnerVariant12: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const SpinnerVariant13: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const SpinnerVariant14: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
