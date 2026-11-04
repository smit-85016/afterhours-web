export interface PointerState {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1 (0 at center)
  normalizedY: number; // -1 to 1 (0 at center)
  isInside: boolean;
  isNearCore: boolean;
  lastMoveTime: number;
  distanceFromCenter: number;
}

export type RippleColorType = 'violet' | 'magenta' | 'hybrid' | 'resonance';

export interface RippleWave {
  id: number;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  initialOpacity: number;
  opacity: number;
  colorType: RippleColorType;
  lineWidth: number;
  fadeExponent?: number;
}

export interface MagneticTrailNode {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  radius: number;
  hue: string;
}

export interface CoreParticle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  opacity: number;
  baseOpacity: number;
  color: string;
  pulsePhase: number;
  pulseSpeed: number;
  magnetFactor: number;
}

export interface ParallaxFactors {
  outerTilt: number;
  outerShift: number;
  midTilt: number;
  midShift: number;
  innerTilt: number;
  innerShift: number;
  coreTilt: number;
  coreShift: number;
}

export interface OrbitalCoreProps {
  isNearCore: boolean;
  isHovered: boolean;
  onCoreTrigger?: () => void;
  coreRef?: React.RefObject<HTMLDivElement>;
}

export interface OrbitalRingsProps {
  outerRef?: React.RefObject<HTMLDivElement>;
  midRef?: React.RefObject<HTMLDivElement>;
  innerRef?: React.RefObject<HTMLDivElement>;
  isPointerInside?: boolean;
}

export interface EnergyCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  width: number;
  height: number;
}
