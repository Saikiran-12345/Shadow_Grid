import React from 'react';
import { cn } from '@/utils/cn';

export interface AvatarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({ 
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

export const AvatarVariant0: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant1: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant2: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant3: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant4: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant5: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant6: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant7: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant8: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant9: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant10: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant11: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant12: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant13: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};

export const AvatarVariant14: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} />;
};
