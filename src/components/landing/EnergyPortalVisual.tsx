import React from 'react';
import { TheAfterhoursCore, TheAfterhoursCoreProps } from './orbital-core/TheAfterhoursCore';

/**
 * EnergyPortalVisual — THE AFTERHOURS CORE
 *
 * Futuristic interactive orbital energy core featuring:
 * 1. Cursor Parallax (3D perspective tilt with differential ring depth & easing)
 * 2. Energy Ripples (Expanding circular violet/magenta waves & core resonance shockwaves)
 * 3. Magnetic Light Trail (Glowing trailing aurora & particle magnetic attraction)
 */
export const EnergyPortalVisual: React.FC<TheAfterhoursCoreProps> = (props) => {
  return <TheAfterhoursCore {...props} />;
};

export { TheAfterhoursCore };
