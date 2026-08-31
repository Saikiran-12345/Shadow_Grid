import React from 'react';
import { cn } from '@/utils/cn';

export interface RadioGroupProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ 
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

export const RadioGroupVariant0: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const RadioGroupVariant1: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const RadioGroupVariant2: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const RadioGroupVariant3: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const RadioGroupVariant4: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const RadioGroupVariant5: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const RadioGroupVariant6: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const RadioGroupVariant7: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const RadioGroupVariant8: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const RadioGroupVariant9: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const RadioGroupVariant10: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const RadioGroupVariant11: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const RadioGroupVariant12: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const RadioGroupVariant13: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const RadioGroupVariant14: React.FC<RadioGroupProps> = (props) => {
  return <RadioGroup {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
