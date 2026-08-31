import React from 'react';
import { cn } from '@/utils/cn';

export interface CheckboxProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({ 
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

export const CheckboxVariant0: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant1: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant2: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant3: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant4: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant5: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant6: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant7: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant8: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant9: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant10: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant11: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant12: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant13: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};

export const CheckboxVariant14: React.FC<CheckboxProps> = (props) => {
  return <Checkbox {...props} />;
};
