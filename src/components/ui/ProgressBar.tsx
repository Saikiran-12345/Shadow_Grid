import React from 'react';
import { cn } from '@/utils/cn';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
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

export const ProgressBarVariant0: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ProgressBarVariant1: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ProgressBarVariant2: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ProgressBarVariant3: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ProgressBarVariant4: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ProgressBarVariant5: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ProgressBarVariant6: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ProgressBarVariant7: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ProgressBarVariant8: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ProgressBarVariant9: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ProgressBarVariant10: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ProgressBarVariant11: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ProgressBarVariant12: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ProgressBarVariant13: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ProgressBarVariant14: React.FC<ProgressBarProps> = (props) => {
  return <ProgressBar {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
