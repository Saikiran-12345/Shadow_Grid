import React from 'react';
import { cn } from '@/utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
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

export const CardVariant0: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const CardVariant1: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const CardVariant2: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const CardVariant3: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const CardVariant4: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const CardVariant5: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const CardVariant6: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const CardVariant7: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const CardVariant8: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const CardVariant9: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const CardVariant10: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const CardVariant11: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const CardVariant12: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const CardVariant13: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const CardVariant14: React.FC<CardProps> = (props) => {
  return <Card {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
