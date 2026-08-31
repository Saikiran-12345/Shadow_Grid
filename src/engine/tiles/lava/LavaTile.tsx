import React from 'react';
import { cn } from '@/utils/cn';
import { useLavaLogic } from './useLavaLogic';

export interface LavaTileProps {
  x: number;
  y: number;
  isRevealed: boolean;
  isActive: boolean;
  onInteract: (x: number, y: number) => void;
}

export const LavaTile: React.FC<LavaTileProps> = ({ x, y, isRevealed, isActive, onInteract }) => {
  const { getStyles, getIcon } = useLavaLogic(isRevealed, isActive);
  
  return (
    <div 
      className={cn(
        "w-full h-full flex items-center justify-center transition-all duration-300 rounded-sm cursor-pointer border",
        getStyles()
      )}
      onClick={() => onInteract(x, y)}
      role="button"
      aria-label={`Lava tile at ${x}, ${y}`}
    >
      {getIcon()}
    </div>
  );
};

export const LavaTileVariant0: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 0 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant1: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 1 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant2: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 2 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant3: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 3 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant4: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 4 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant5: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 5 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant6: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 6 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant7: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 7 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant8: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 8 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant9: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 9 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant10: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 10 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};

export const LavaTileVariant11: React.FC<LavaTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 11 rendering logic for Lava with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <LavaTile {...props} />
    </div>
  );
};
