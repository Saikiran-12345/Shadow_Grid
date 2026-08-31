import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ 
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

export const BadgeVariant0: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant1: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant2: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant3: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant4: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant5: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant6: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant7: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant8: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant9: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant10: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant11: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant12: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant13: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};

export const BadgeVariant14: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} />;
};
