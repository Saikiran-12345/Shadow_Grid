import React from 'react';
import { cn } from '@/utils/cn';

export interface TabsProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Tabs: React.FC<TabsProps> = ({ 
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

export const TabsVariant0: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const TabsVariant1: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const TabsVariant2: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const TabsVariant3: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const TabsVariant4: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const TabsVariant5: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const TabsVariant6: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const TabsVariant7: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const TabsVariant8: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const TabsVariant9: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const TabsVariant10: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const TabsVariant11: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const TabsVariant12: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const TabsVariant13: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const TabsVariant14: React.FC<TabsProps> = (props) => {
  return <Tabs {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
