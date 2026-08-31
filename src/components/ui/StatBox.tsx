import React from 'react';
import { cn } from '@/utils/cn';

export interface StatBoxProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const StatBox: React.FC<StatBoxProps> = ({ 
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

export const StatBoxVariant0: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant1: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant2: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant3: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant4: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant5: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant6: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant7: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant8: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant9: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant10: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant11: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant12: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant13: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};

export const StatBoxVariant14: React.FC<StatBoxProps> = (props) => {
  return <StatBox {...props} />;
};
