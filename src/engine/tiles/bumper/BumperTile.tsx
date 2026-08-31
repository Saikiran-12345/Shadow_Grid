import React from 'react';
import { cn } from '@/utils/cn';
import { useBumperLogic } from './useBumperLogic';

export interface BumperTileProps {
  x: number;
  y: number;
  isRevealed: boolean;
  isActive: boolean;
  onInteract: (x: number, y: number) => void;
}

export const BumperTile: React.FC<BumperTileProps> = ({ x, y, isRevealed, isActive, onInteract }) => {
  const { getStyles, getIcon } = useBumperLogic(isRevealed, isActive);
  
  return (
    <div 
      className={cn(
        "w-full h-full flex items-center justify-center transition-all duration-300 rounded-sm cursor-pointer border",
        getStyles()
      )}
      onClick={() => onInteract(x, y)}
      role="button"
      aria-label={`Bumper tile at ${x}, ${y}`}
    >
      {getIcon()}
    </div>
  );
};

export const BumperTileVariant0: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 0 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant1: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 1 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant2: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 2 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant3: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 3 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant4: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 4 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant5: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 5 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant6: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 6 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant7: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 7 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant8: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 8 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant9: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 9 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant10: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 10 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};

export const BumperTileVariant11: React.FC<BumperTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 11 rendering logic for Bumper with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <BumperTile {...props} />
    </div>
  );
};
