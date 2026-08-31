import React from 'react';
import { cn } from '@/utils/cn';
import { useMagnetLogic } from './useMagnetLogic';

export interface MagnetTileProps {
  x: number;
  y: number;
  isRevealed: boolean;
  isActive: boolean;
  onInteract: (x: number, y: number) => void;
}

export const MagnetTile: React.FC<MagnetTileProps> = ({ x, y, isRevealed, isActive, onInteract }) => {
  const { getStyles, getIcon } = useMagnetLogic(isRevealed, isActive);
  
  return (
    <div 
      className={cn(
        "w-full h-full flex items-center justify-center transition-all duration-300 rounded-sm cursor-pointer border",
        getStyles()
      )}
      onClick={() => onInteract(x, y)}
      role="button"
      aria-label={`Magnet tile at ${x}, ${y}`}
    >
      {getIcon()}
    </div>
  );
};

export const MagnetTileVariant0: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 0 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant1: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 1 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant2: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 2 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant3: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 3 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant4: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 4 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant5: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 5 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant6: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 6 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant7: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 7 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant8: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 8 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant9: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 9 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant10: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 10 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};

export const MagnetTileVariant11: React.FC<MagnetTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 11 rendering logic for Magnet with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <MagnetTile {...props} />
    </div>
  );
};
