import React from 'react';
import { cn } from '@/utils/cn';

export interface TooltipProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Tooltip: React.FC<TooltipProps> = ({ 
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

export const TooltipVariant0: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant1: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant2: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant3: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant4: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant5: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant6: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant7: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant8: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant9: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant10: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant11: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant12: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant13: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};

export const TooltipVariant14: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} />;
};
