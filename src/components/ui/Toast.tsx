import React from 'react';
import { cn } from '@/utils/cn';

export interface ToastProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Toast: React.FC<ToastProps> = ({ 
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

export const ToastVariant0: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ToastVariant1: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ToastVariant2: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ToastVariant3: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ToastVariant4: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ToastVariant5: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ToastVariant6: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ToastVariant7: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ToastVariant8: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ToastVariant9: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const ToastVariant10: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const ToastVariant11: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const ToastVariant12: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const ToastVariant13: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const ToastVariant14: React.FC<ToastProps> = (props) => {
  return <Toast {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
