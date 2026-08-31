import React from 'react';
import { cn } from '@/utils/cn';

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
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

export const HeaderVariant0: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const HeaderVariant1: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const HeaderVariant2: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const HeaderVariant3: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const HeaderVariant4: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const HeaderVariant5: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const HeaderVariant6: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const HeaderVariant7: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const HeaderVariant8: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const HeaderVariant9: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const HeaderVariant10: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const HeaderVariant11: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const HeaderVariant12: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const HeaderVariant13: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const HeaderVariant14: React.FC<HeaderProps> = (props) => {
  return <Header {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
