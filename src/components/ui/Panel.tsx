import React from 'react';
import { cn } from '@/utils/cn';

export interface PanelProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Panel: React.FC<PanelProps> = ({ 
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

export const PanelVariant0: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant1: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant2: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant3: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant4: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant5: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant6: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant7: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant8: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant9: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant10: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant11: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant12: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant13: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};

export const PanelVariant14: React.FC<PanelProps> = (props) => {
  return <Panel {...props} />;
};
