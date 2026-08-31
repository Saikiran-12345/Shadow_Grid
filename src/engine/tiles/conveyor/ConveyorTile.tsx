import React from 'react';
import { cn } from '@/utils/cn';
import { useConveyorLogic } from './useConveyorLogic';

export interface ConveyorTileProps {
  x: number;
  y: number;
  isRevealed: boolean;
  isActive: boolean;
  onInteract: (x: number, y: number) => void;
}

export const ConveyorTile: React.FC<ConveyorTileProps> = ({ x, y, isRevealed, isActive, onInteract }) => {
  const { getStyles, getIcon } = useConveyorLogic(isRevealed, isActive);
  
  return (
    <div 
      className={cn(
        "w-full h-full flex items-center justify-center transition-all duration-300 rounded-sm cursor-pointer border",
        getStyles()
      )}
      onClick={() => onInteract(x, y)}
      role="button"
      aria-label={`Conveyor tile at ${x}, ${y}`}
    >
      {getIcon()}
    </div>
  );
};

export const ConveyorTileVariant0: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 0 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant1: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 1 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant2: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 2 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant3: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 3 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant4: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 4 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant5: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 5 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant6: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 6 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant7: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 7 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant8: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 8 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant9: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 9 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant10: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 10 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};

export const ConveyorTileVariant11: React.FC<ConveyorTileProps & { intensity?: number; scale?: number }> = (props) => {
  // Procedural variant 11 rendering logic for Conveyor with scaling and custom parameters
  const transformStyle = { transform: `scale(${props.scale || 1.0})` };
  return (
    <div className="opacity-{props.intensity || 1}" style={transformStyle}>
      <ConveyorTile {...props} />
    </div>
  );
};
