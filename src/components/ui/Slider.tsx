import React from 'react';
import { cn } from '@/utils/cn';

export interface SliderProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Slider: React.FC<SliderProps> = ({ 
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

export const SliderVariant0: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const SliderVariant1: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const SliderVariant2: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const SliderVariant3: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const SliderVariant4: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const SliderVariant5: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const SliderVariant6: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const SliderVariant7: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const SliderVariant8: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const SliderVariant9: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};

export const SliderVariant10: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.5 } as any} />;
};

export const SliderVariant11: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.6 } as any} />;
};

export const SliderVariant12: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.7 } as any} />;
};

export const SliderVariant13: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.8 } as any} />;
};

export const SliderVariant14: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={{ ...props.className, opacity: 0.9 } as any} />;
};
