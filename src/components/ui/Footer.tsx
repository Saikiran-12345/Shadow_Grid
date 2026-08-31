import React from 'react';
import { cn } from '@/utils/cn';

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ 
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

export const FooterVariant0: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const FooterVariant1: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const FooterVariant2: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const FooterVariant3: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const FooterVariant4: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const FooterVariant5: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const FooterVariant6: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const FooterVariant7: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const FooterVariant8: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const FooterVariant9: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const FooterVariant10: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const FooterVariant11: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const FooterVariant12: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const FooterVariant13: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const FooterVariant14: React.FC<FooterProps> = (props) => {
  return <Footer {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
