import React from 'react';
import { cn } from '@/utils/cn';

export interface DividerProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Divider: React.FC<DividerProps> = ({ 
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

export const DividerVariant0: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant1: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant2: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant3: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant4: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant5: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant6: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant7: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant8: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant9: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant10: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant11: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant12: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant13: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};

export const DividerVariant14: React.FC<DividerProps> = (props) => {
  return <Divider {...props} />;
};
