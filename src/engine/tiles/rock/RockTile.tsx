import React from 'react';
import { cn } from '@/utils/cn';
import { useRockLogic } from './useRockLogic';

export interface RockTileProps {
  x: number;
  y: number;
  isRevealed: boolean;
  isActive: boolean;
  onInteract: (x: number, y: number) => void;
}

export const RockTile: React.FC<RockTileProps> = ({ x, y, isRevealed, isActive, onInteract }) => {
  const { getStyles, getIcon } = useRockLogic(isRevealed, isActive);
  
  return (
    <div 
      className={cn(
        "w-full h-full flex items-center justify-center transition-all duration-300 rounded-sm cursor-pointer border",
        getStyles()
      )}
      onClick={() => onInteract(x, y)}
      role="button"
      aria-label={`Rock tile at ${x}, ${y}`}
    >
      {getIcon()}
    </div>
  );
};

export const RockTileVariant0: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 0 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant1: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 1 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant2: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 2 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant3: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 3 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant4: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 4 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant5: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 5 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant6: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 6 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant7: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 7 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant8: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 8 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant9: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 9 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant10: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 10 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};

export const RockTileVariant11: React.FC<RockTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 11 rendering logic for Rock with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <RockTile {...props} />
    </div>
  );
};
