import React from 'react';
import { cn } from '@/utils/cn';

export interface MenuProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Menu: React.FC<MenuProps> = ({ 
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

export const MenuVariant0: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const MenuVariant1: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const MenuVariant2: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const MenuVariant3: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const MenuVariant4: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const MenuVariant5: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const MenuVariant6: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const MenuVariant7: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const MenuVariant8: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const MenuVariant9: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const MenuVariant10: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const MenuVariant11: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const MenuVariant12: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const MenuVariant13: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const MenuVariant14: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
