import React from 'react';
import { cn } from '@/utils/cn';

export interface ModalProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Modal: React.FC<ModalProps> = ({ 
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

export const ModalVariant0: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant1: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant2: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant3: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant4: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant5: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant6: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant7: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant8: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant9: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant10: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant11: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant12: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant13: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};

export const ModalVariant14: React.FC<ModalProps> = (props) => {
  return <Modal {...props} />;
};
