import React from 'react';
import { cn } from '@/utils/cn';

export interface AvatarGlyphProps {
  avatarId: string;
  colorHue?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showHalo?: boolean;
}

export const AVATAR_OPTIONS = [
  { id: 'vortex', label: 'Vortex', description: 'Cosmic spiral' },
  { id: 'aperture', label: 'Aperture', description: 'Cybernetic shutter' },
  { id: 'crescent', label: 'Crescent', description: 'Late-night moon' },
  { id: 'prism', label: 'Prism', description: 'Geometric refraction' },
  { id: 'phantom', label: 'Phantom', description: 'Anonymous visor' },
  { id: 'pulse', label: 'Pulse', description: 'Orbital frequency' },
  { id: 'matrix', label: 'Matrix', description: 'Cyber polygon' },
  { id: 'eclipse', label: 'Eclipse', description: 'Dark corona' },
];

export const COLOR_HUES = [
  { id: 'violet', label: 'Electric Violet', hex: '#8B5CF6' },
  { id: 'magenta', label: 'Neon Magenta', hex: '#E83ECA' },
  { id: 'bright-violet', label: 'Bright Violet', hex: '#A855F7' },
  { id: 'lavender', label: 'Soft Lavender', hex: '#C4B5FD' },
  { id: 'cyan', label: 'Cyan Aurora', hex: '#06B6D4' },
  { id: 'emerald', label: 'Astral Emerald', hex: '#10B981' },
];

export const AvatarGlyph: React.FC<AvatarGlyphProps> = ({
  avatarId,
  colorHue = '#8B5CF6',
  size = 'md',
  className,
  showHalo = false,
}) => {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const renderShape = () => {
    switch (avatarId) {
      case 'aperture':
        return (
          <g stroke={colorHue} strokeWidth="2" fill="none">
            <circle cx="18" cy="18" r="14" />
            <line x1="8" y1="12" x2="26" y2="16" />
            <line x1="26" y1="16" x2="18" y2="28" />
            <line x1="18" y1="28" x2="8" y2="12" />
            <circle cx="18" cy="18" r="3" fill={colorHue} />
          </g>
        );
      case 'crescent':
        return (
          <path
            d="M25 12C23.5 17 19.5 21 14 21C12.5 21 11.2 20.6 10 20C11.8 24 15.5 26.5 20 26.5C25.5 26.5 30 22 30 16.5C30 14.5 29.2 12.8 28 11.5C27 12 25.8 12 25 12Z"
            fill={colorHue}
            stroke={colorHue}
            strokeWidth="1"
          />
        );
      case 'prism':
        return (
          <g stroke={colorHue} strokeWidth="1.8" fill="none">
            <polygon points="18,6 30,28 6,28" />
            <line x1="18" y1="6" x2="18" y2="28" strokeDasharray="3 2" />
            <circle cx="18" cy="18" r="2.5" fill={colorHue} />
          </g>
        );
      case 'phantom':
        return (
          <g fill="none">
            <rect x="7" y="11" width="22" height="14" rx="7" stroke={colorHue} strokeWidth="1.8" />
            <line x1="10" y1="18" x2="26" y2="18" stroke={colorHue} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="14" cy="18" r="1.5" fill="#FFFFFF" />
            <circle cx="22" cy="18" r="1.5" fill="#FFFFFF" />
          </g>
        );
      case 'pulse':
        return (
          <g stroke={colorHue} fill="none">
            <circle cx="18" cy="18" r="14" strokeWidth="1.5" strokeDasharray="6 3" />
            <circle cx="18" cy="18" r="9" strokeWidth="1.8" />
            <circle cx="18" cy="18" r="4" fill={colorHue} />
          </g>
        );
      case 'matrix':
        return (
          <g stroke={colorHue} strokeWidth="1.8" fill="none">
            <rect x="8" y="8" width="20" height="20" rx="3" />
            <line x1="18" y1="8" x2="18" y2="28" />
            <line x1="8" y1="18" x2="28" y2="18" />
            <circle cx="18" cy="18" r="2" fill="#FFFFFF" />
          </g>
        );
      case 'eclipse':
        return (
          <g>
            <circle cx="18" cy="18" r="13" stroke={colorHue} strokeWidth="2" fill="#08070D" />
            <circle cx="18" cy="18" r="10" fill={colorHue} fillOpacity="0.25" />
            <circle cx="18" cy="18" r="6" fill="#08070D" />
            <circle cx="23" cy="13" r="2" fill={colorHue} />
          </g>
        );
      case 'vortex':
      default:
        return (
          <g stroke={colorHue} strokeWidth="1.8" fill="none">
            <circle cx="18" cy="18" r="14" strokeDasharray="18 4" strokeLinecap="round" />
            <circle cx="18" cy="18" r="8" strokeDasharray="10 4" />
            <circle cx="18" cy="18" r="3" fill={colorHue} />
          </g>
        );
    }
  };

  return (
    <div
      className={cn(
        'relative rounded-2xl flex items-center justify-center shrink-0 bg-ah-surface-hover/80 border border-white/10 select-none overflow-hidden transition-all duration-300',
        sizeMap[size],
        className
      )}
    >
      {/* Background glow halo */}
      {showHalo && (
        <div
          className="absolute inset-0 rounded-2xl blur-md opacity-40 transition-opacity"
          style={{ backgroundColor: colorHue }}
        />
      )}

      {/* SVG Container */}
      <svg
        viewBox="0 0 36 36"
        className="w-4/5 h-4/5 relative z-10 transform hover:scale-105 transition-transform"
      >
        {renderShape()}
      </svg>
    </div>
  );
};
