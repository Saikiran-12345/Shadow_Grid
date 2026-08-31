import React from 'react';
import { cn } from '@/utils/cn';
import { useShadowLogic } from './useShadowLogic';

export interface ShadowTileProps {
  x: number;
  y: number;
  isRevealed: boolean;
  isActive: boolean;
  onInteract: (x: number, y: number) => void;
}

export const ShadowTile: React.FC<ShadowTileProps> = ({ x, y, isRevealed, isActive, onInteract }) => {
  const { getStyles, getIcon } = useShadowLogic(isRevealed, isActive);
  
  return (
    <div 
      className={cn(
        "w-full h-full flex items-center justify-center transition-all duration-300 rounded-sm cursor-pointer border",
        getStyles()
      )}
      onClick={() => onInteract(x, y)}
      role="button"
      aria-label={`Shadow tile at ${x}, ${y}`}
    >
      {getIcon()}
    </div>
  );
};

export const ShadowTileVariant0: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 0 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant1: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 1 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant2: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 2 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant3: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 3 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant4: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 4 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant5: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 5 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant6: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 6 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant7: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 7 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant8: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 8 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant9: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 9 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant10: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 10 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};

export const ShadowTileVariant11: React.FC<ShadowTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 11 rendering logic for Shadow with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ShadowTile {...props} />
    </div>
  );
};
