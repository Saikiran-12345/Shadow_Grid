import React from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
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

export const ButtonVariant0: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ButtonVariant1: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ButtonVariant2: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ButtonVariant3: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ButtonVariant4: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ButtonVariant5: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ButtonVariant6: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ButtonVariant7: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ButtonVariant8: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ButtonVariant9: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ButtonVariant10: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ButtonVariant11: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ButtonVariant12: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ButtonVariant13: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ButtonVariant14: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
