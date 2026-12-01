import React from 'react';

export interface GIGLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'emblem' | 'horizontal' | 'full' | 'badge';
  theme?: 'light' | 'dark' | 'auto';
  showText?: boolean;
  showTagline?: boolean;
  title?: string;
}

/**
 * Official Getasew Investment Group (GIG) Emblem
 * Accurately vectorized from the official brand identity:
 * - Top-Right: Solid Orange Circle (Head / Human focus)
 * - Top-Left: Orange Architectural Arch
 * - Middle-Left: Charcoal Grey Block (#58595B) with rounded corner
 * - Middle-Right: Vibrant Orange Crossbar (#F37021) with rounded terminal
 * - Bottom-Left: Slate Grey Fin/Corner Wedge (#808285)
 * - Bottom-Right: Vibrant Orange Curved Bowl (#F37021)
 */
export const GIGEmblem: React.FC<{
  className?: string;
  sizeClass?: string;
}> = ({ className = '', sizeClass = 'w-10 h-10' }) => {
  return (
    <div className={`relative shrink-0 flex items-center justify-center ${sizeClass} ${className}`}>
      <svg
        viewBox="0 0 160 160"
        className="w-full h-full drop-shadow-xs select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Getasew Investment Group Official Emblem"
      >
        {/* Top-Right Orange Circle (Head / Person) */}
        <circle cx="118" cy="32" r="14" fill="#F37021" />

        {/* Top-Left Orange Architectural Arch */}
        <path
          d="M 44 54 L 44 28 C 44 18 52 12 64 12 L 78 12 C 86 12 92 16 92 24 L 92 54 C 80 46 58 46 44 54 Z"
          fill="#F37021"
        />

        {/* Middle-Left Dark Charcoal Grey Block (#58595B) */}
        <path
          d="M 44 62 L 92 62 L 92 94 L 66 94 C 54 94 44 86 44 74 Z"
          fill="#58595B"
        />

        {/* Bottom-Left Slate Grey Fin / Corner Bracket (#808285) */}
        <path
          d="M 30 134 L 30 90 C 30 114 48 132 74 134 Z"
          fill="#808285"
        />

        {/* Middle-Right Vibrant Orange Crossbar (#F37021) */}
        <path
          d="M 100 62 L 126 62 A 16 16 0 0 1 126 94 L 100 94 Z"
          fill="#F37021"
        />

        {/* Bottom-Right Vibrant Orange Curved Bowl (#F37021) */}
        <path
          d="M 100 102 C 122 102 134 108 134 116 C 134 126 120 134 100 134 Z"
          fill="#F37021"
        />
      </svg>
    </div>
  );
};

export const GIGLogo: React.FC<GIGLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'horizontal',
  theme = 'auto',
  showText = true,
  showTagline = true,
  title,
}) => {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
    '2xl': 'w-32 h-32',
  };

  const isDark = theme === 'dark';

  // Variant: Emblem Only
  if (variant === 'emblem' || !showText) {
    return <GIGEmblem sizeClass={sizeMap[size]} className={className} />;
  }

  // Variant: Full Official Lockup (Matching the provided document page 1: Emblem + GIG + “People First”)
  if (variant === 'full') {
    return (
      <div className={`flex flex-col items-center justify-center text-center ${className}`}>
        <GIGEmblem sizeClass={sizeMap[size]} />
        <div className="mt-2.5 flex flex-col items-center">
          <span
            className={`font-display tracking-[0.2em] font-light text-2xl sm:text-3xl leading-none ${
              isDark ? 'text-white' : 'text-[#3A3A3C]'
            }`}
          >
            GIG
          </span>
          {showTagline && (
            <span
              className={`mt-1 font-serif italic text-xs sm:text-sm tracking-wide ${
                isDark ? 'text-slate-300' : 'text-[#4A4A4C]'
              }`}
            >
              “People First”
            </span>
          )}
        </div>
      </div>
    );
  }

  // Variant: Badge (Encapsulated on clean card)
  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center gap-3 bg-white p-2.5 px-4 rounded-2xl shadow-md border border-slate-200/80 ${className}`}
      >
        <GIGEmblem sizeClass={sizeMap[size]} />
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-2">
            <span className="font-display font-light text-lg tracking-widest text-[#3A3A3C] leading-none">
              GIG
            </span>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
              EIMS
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-800 leading-tight">
            Getasew Investment Group
          </span>
          {showTagline && (
            <span className="text-[10px] font-serif italic text-slate-500">
              “People First”
            </span>
          )}
        </div>
      </div>
    );
  }

  // Default: Horizontal Layout (for Navbar, Headers, and top brand strips)
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <GIGEmblem sizeClass={sizeMap[size]} />

      <div className="flex flex-col text-left">
        <div className="flex items-center gap-2">
          <span
            className={`font-display text-base sm:text-lg font-bold tracking-tight leading-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {title || 'Getasew Investment Group'}
          </span>
          <span className="text-[11px] font-mono font-bold text-amber-600 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
            GIG
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-xs font-serif italic tracking-wide ${
              isDark ? 'text-amber-300/90' : 'text-slate-500'
            }`}
          >
            “People First”
          </span>
        )}
      </div>
    </div>
  );
};
