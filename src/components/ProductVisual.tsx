import React from 'react';
import { ProductVisualKey } from '../types/shopping';

interface ProductVisualProps {
  visualKey: ProductVisualKey;
  title: string;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  visualKey,
  title,
  className = '',
}) => {
  return (
    <div
      className={`relative flex items-center justify-center bg-[#F5F5F5] overflow-hidden select-none ${className}`}
      role="img"
      aria-label={title}
    >
      {/* Subtle studio floor shadow */}
      <div className="absolute bottom-4 w-3/5 h-3 rounded-full bg-black/[0.05] blur-[2px]" />

      <svg
        viewBox="0 0 240 180"
        className="w-4/5 h-4/5 relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {renderArtwork(visualKey)}
      </svg>
    </div>
  );
};

function renderArtwork(key: ProductVisualKey): React.ReactNode {
  switch (key) {
    case 'mattress':
      return (
        <g>
          <rect x="28" y="68" width="184" height="58" rx="8" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="2.5" />
          <path d="M28 96H212" stroke="#E4E4E7" strokeWidth="2" />
          <path d="M40 68C60 56 180 56 200 68" fill="#F9FAFB" stroke="#D4D4D8" strokeWidth="2" />
          <rect x="46" y="48" width="46" height="18" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="2" />
          <rect x="98" y="48" width="46" height="18" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="2" />
          <rect x="28" y="102" width="184" height="24" rx="4" fill="#F68B1E" fillOpacity="0.16" />
          <line x1="48" y1="82" x2="192" y2="82" stroke="#E4E4E7" strokeWidth="2" strokeDasharray="6 6" />
        </g>
      );

    case 'refrigerator':
      return (
        <g>
          <rect x="78" y="20" width="84" height="140" rx="8" fill="#E5E7EB" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="82" y="24" width="76" height="44" rx="4" fill="#F4F4F5" />
          <rect x="82" y="72" width="76" height="84" rx="4" fill="#FAFAFA" />
          <line x1="78" y1="70" x2="162" y2="70" stroke="#52525B" strokeWidth="2.5" />
          <rect x="144" y="38" width="5" height="20" rx="2.5" fill="#52525B" />
          <rect x="144" y="84" width="5" height="32" rx="2.5" fill="#52525B" />
          <rect x="94" y="36" width="18" height="6" rx="2" fill="#F68B1E" />
        </g>
      );

    case 'cookware':
      return (
        <g>
          <ellipse cx="120" cy="118" rx="62" ry="14" fill="#3F3F46" />
          <rect x="58" y="78" width="124" height="40" rx="8" fill="#52525B" stroke="#27272A" strokeWidth="2" />
          <ellipse cx="120" cy="78" rx="62" ry="14" fill="#71717A" stroke="#27272A" strokeWidth="2" />
          <ellipse cx="120" cy="78" rx="52" ry="10" fill="#D4D4D8" fillOpacity="0.45" />
          <rect x="36" y="86" width="22" height="10" rx="5" fill="#27272A" />
          <rect x="182" y="86" width="22" height="10" rx="5" fill="#27272A" />
          <rect x="108" y="56" width="24" height="10" rx="4" fill="#F68B1E" />
          <path d="M120 66V74" stroke="#27272A" strokeWidth="3" />
        </g>
      );

    case 'curtains':
      return (
        <g>
          <line x1="36" y1="30" x2="204" y2="30" stroke="#27272A" strokeWidth="4" strokeLinecap="round" />
          <rect x="44" y="34" width="66" height="118" rx="3" fill="#E7E5E4" stroke="#A8A29E" strokeWidth="2" />
          <rect x="130" y="34" width="66" height="118" rx="3" fill="#E7E5E4" stroke="#A8A29E" strokeWidth="2" />
          <line x1="66" y1="34" x2="66" y2="152" stroke="#D6D3D1" strokeWidth="2" />
          <line x1="88" y1="34" x2="88" y2="152" stroke="#D6D3D1" strokeWidth="2" />
          <line x1="152" y1="34" x2="152" y2="152" stroke="#D6D3D1" strokeWidth="2" />
          <line x1="174" y1="34" x2="174" y2="152" stroke="#D6D3D1" strokeWidth="2" />
          <circle cx="55" cy="30" r="3" fill="#F68B1E" />
          <circle cx="99" cy="30" r="3" fill="#F68B1E" />
          <circle cx="141" cy="30" r="3" fill="#F68B1E" />
          <circle cx="185" cy="30" r="3" fill="#F68B1E" />
        </g>
      );

    case 'sofa':
      return (
        <g>
          <rect x="44" y="64" width="152" height="48" rx="12" fill="#D6D3D1" stroke="#57534E" strokeWidth="2.5" />
          <rect x="34" y="88" width="20" height="44" rx="6" fill="#E7E5E4" stroke="#57534E" strokeWidth="2" />
          <rect x="186" y="88" width="20" height="44" rx="6" fill="#E7E5E4" stroke="#57534E" strokeWidth="2" />
          <rect x="54" y="96" width="64" height="28" rx="6" fill="#F5F5F4" stroke="#78716C" strokeWidth="2" />
          <rect x="122" y="96" width="64" height="28" rx="6" fill="#F5F5F4" stroke="#78716C" strokeWidth="2" />
          <rect x="64" y="76" width="26" height="20" rx="5" fill="#F68B1E" fillOpacity="0.85" />
          <line x1="56" y1="132" x2="52" y2="148" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <line x1="184" y1="132" x2="188" y2="148" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'storage-rack':
      return (
        <g>
          <line x1="58" y1="26" x2="58" y2="152" stroke="#27272A" strokeWidth="4" strokeLinecap="round" />
          <line x1="182" y1="26" x2="182" y2="152" stroke="#27272A" strokeWidth="4" strokeLinecap="round" />
          <rect x="52" y="42" width="136" height="8" rx="2" fill="#D97706" fillOpacity="0.7" stroke="#27272A" strokeWidth="1.5" />
          <rect x="52" y="74" width="136" height="8" rx="2" fill="#D97706" fillOpacity="0.7" stroke="#27272A" strokeWidth="1.5" />
          <rect x="52" y="106" width="136" height="8" rx="2" fill="#D97706" fillOpacity="0.7" stroke="#27272A" strokeWidth="1.5" />
          <rect x="52" y="138" width="136" height="8" rx="2" fill="#D97706" fillOpacity="0.7" stroke="#27272A" strokeWidth="1.5" />
          <rect x="74" y="54" width="38" height="20" rx="3" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1.5" />
          <rect x="124" y="86" width="44" height="20" rx="3" fill="#F68B1E" fillOpacity="0.25" stroke="#F68B1E" strokeWidth="1.5" />
        </g>
      );

    case 'cleaning-kit':
      return (
        <g>
          <path d="M56 84H126L118 144H64L56 84Z" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="52" y="76" width="78" height="10" rx="4" fill="#F68B1E" />
          <line x1="92" y1="30" x2="92" y2="128" stroke="#52525B" strokeWidth="4" strokeLinecap="round" />
          <rect x="142" y="68" width="42" height="76" rx="8" fill="#E4E4E7" stroke="#3F3F46" strokeWidth="2" />
          <rect x="152" y="54" width="22" height="14" rx="3" fill="#F68B1E" />
          <rect x="150" y="92" width="26" height="24" rx="2" fill="#FFFFFF" />
        </g>
      );

    case 'laptop':
      return (
        <g>
          <rect x="44" y="38" width="152" height="92" rx="8" fill="#18181B" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="52" y="46" width="136" height="76" rx="4" fill="#F4F4F5" />
          <rect x="64" y="58" width="52" height="32" rx="3" fill="#E4E4E7" />
          <rect x="124" y="58" width="52" height="14" rx="3" fill="#F68B1E" fillOpacity="0.85" />
          <rect x="124" y="78" width="52" height="12" rx="3" fill="#D4D4D8" />
          <path d="M26 130H214L204 144H36L26 130Z" fill="#D4D4D8" stroke="#52525B" strokeWidth="2" />
          <rect x="102" y="133" width="36" height="4" rx="2" fill="#71717A" />
        </g>
      );

    case 'monitor':
      return (
        <g>
          <rect x="34" y="30" width="172" height="100" rx="6" fill="#18181B" stroke="#27272A" strokeWidth="2.5" />
          <rect x="40" y="36" width="160" height="86" rx="2" fill="#FFFFFF" />
          <rect x="52" y="48" width="66" height="62" rx="3" fill="#F4F4F5" />
          <rect x="126" y="48" width="62" height="28" rx="3" fill="#F68B1E" fillOpacity="0.2" />
          <rect x="126" y="82" width="62" height="28" rx="3" fill="#E4E4E7" />
          <rect x="110" y="130" width="20" height="20" fill="#52525B" />
          <rect x="82" y="148" width="76" height="7" rx="3" fill="#3F3F46" />
        </g>
      );

    case 'keyboard-mouse':
      return (
        <g>
          <rect x="28" y="64" width="132" height="58" rx="8" fill="#27272A" stroke="#18181B" strokeWidth="2" />
          <rect x="38" y="74" width="112" height="10" rx="2" fill="#52525B" />
          <rect x="38" y="88" width="112" height="10" rx="2" fill="#52525B" />
          <rect x="54" y="102" width="64" height="10" rx="2" fill="#71717A" />
          <rect x="132" y="102" width="18" height="10" rx="2" fill="#F68B1E" />
          <rect x="174" y="70" width="36" height="52" rx="18" fill="#27272A" stroke="#18181B" strokeWidth="2" />
          <line x1="192" y1="70" x2="192" y2="92" stroke="#52525B" strokeWidth="2" />
          <rect x="190" y="78" width="4" height="10" rx="2" fill="#F68B1E" />
        </g>
      );

    case 'office-chair':
      return (
        <g>
          <rect x="78" y="26" width="84" height="68" rx="16" fill="#27272A" stroke="#18181B" strokeWidth="2.5" />
          <rect x="86" y="34" width="68" height="52" rx="10" fill="#3F3F46" />
          <rect x="70" y="96" width="100" height="18" rx="6" fill="#18181B" />
          <path d="M62 72V104H76" stroke="#52525B" strokeWidth="4" strokeLinecap="round" />
          <path d="M178 72V104H164" stroke="#52525B" strokeWidth="4" strokeLinecap="round" />
          <line x1="120" y1="114" x2="120" y2="142" stroke="#52525B" strokeWidth="6" />
          <path d="M80 148L120 138L160 148" stroke="#27272A" strokeWidth="5" strokeLinecap="round" />
          <rect x="96" y="74" width="48" height="6" rx="3" fill="#F68B1E" />
        </g>
      );

    case 'desk':
      return (
        <g>
          <rect x="30" y="64" width="180" height="14" rx="3" fill="#D97706" fillOpacity="0.72" stroke="#78350F" strokeWidth="2" />
          <rect x="42" y="78" width="10" height="72" fill="#27272A" />
          <rect x="188" y="78" width="10" height="72" fill="#27272A" />
          <line x1="52" y1="92" x2="188" y2="92" stroke="#3F3F46" strokeWidth="4" />
          <rect x="84" y="42" width="48" height="22" rx="3" fill="#18181B" />
          <rect x="150" y="54" width="24" height="10" rx="2" fill="#F68B1E" />
        </g>
      );

    case 'printer':
      return (
        <g>
          <rect x="74" y="34" width="92" height="32" rx="4" fill="#FFFFFF" stroke="#52525B" strokeWidth="2" />
          <rect x="46" y="64" width="148" height="58" rx="8" fill="#27272A" />
          <rect x="58" y="74" width="124" height="18" rx="3" fill="#3F3F46" />
          <rect x="74" y="106" width="92" height="34" rx="3" fill="#FAFAFA" stroke="#52525B" strokeWidth="2" />
          <circle cx="170" cy="83" r="4" fill="#F68B1E" />
        </g>
      );

    case 'smartphone':
      return (
        <g>
          <rect x="82" y="22" width="76" height="136" rx="14" fill="#18181B" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="88" y="30" width="64" height="120" rx="9" fill="#FFFFFF" />
          <rect x="108" y="34" width="24" height="4" rx="2" fill="#27272A" />
          <rect x="96" y="50" width="48" height="44" rx="6" fill="#F68B1E" fillOpacity="0.18" />
          <rect x="96" y="102" width="48" height="14" rx="4" fill="#F4F4F5" />
          <rect x="96" y="122" width="32" height="14" rx="4" fill="#F4F4F5" />
        </g>
      );

    case 'tablet':
      return (
        <g>
          <rect x="44" y="32" width="152" height="114" rx="10" fill="#18181B" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="52" y="40" width="136" height="98" rx="4" fill="#FFFFFF" />
          <rect x="64" y="52" width="70" height="74" rx="4" fill="#F4F4F5" />
          <rect x="142" y="52" width="34" height="34" rx="4" fill="#F68B1E" fillOpacity="0.22" />
          <line x1="158" y1="100" x2="186" y2="128" stroke="#F68B1E" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'backpack':
      return (
        <g>
          <path d="M98 34C98 24 142 24 142 34" stroke="#27272A" strokeWidth="5" strokeLinecap="round" />
          <rect x="66" y="38" width="108" height="116" rx="22" fill="#3F3F46" stroke="#18181B" strokeWidth="2.5" />
          <rect x="78" y="88" width="84" height="50" rx="10" fill="#52525B" stroke="#27272A" strokeWidth="2" />
          <rect x="106" y="60" width="28" height="12" rx="3" fill="#F68B1E" />
          <line x1="88" y1="102" x2="152" y2="102" stroke="#27272A" strokeWidth="2.5" />
        </g>
      );

    case 'stationery':
      return (
        <g>
          <rect x="52" y="34" width="84" height="114" rx="5" fill="#27272A" />
          <rect x="62" y="34" width="74" height="114" rx="3" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2" />
          <rect x="74" y="52" width="50" height="16" rx="2" fill="#F68B1E" fillOpacity="0.85" />
          <rect x="150" y="42" width="14" height="96" rx="4" fill="#F68B1E" />
          <rect x="172" y="56" width="12" height="82" rx="3" fill="#3F3F46" />
        </g>
      );

    case 'water-bottle':
      return (
        <g>
          <rect x="66" y="32" width="44" height="118" rx="14" fill="#27272A" />
          <rect x="78" y="20" width="20" height="14" rx="3" fill="#A1A1AA" />
          <rect x="74" y="64" width="28" height="36" rx="3" fill="#F68B1E" />
          <rect x="122" y="84" width="66" height="64" rx="8" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="122" y="84" width="66" height="16" rx="6" fill="#F68B1E" />
        </g>
      );

    case 'baby-crib':
      return (
        <g>
          <rect x="40" y="44" width="160" height="96" rx="4" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
          <line x1="64" y1="44" x2="64" y2="122" stroke="#D97706" strokeWidth="3" />
          <line x1="86" y1="44" x2="86" y2="122" stroke="#D97706" strokeWidth="3" />
          <line x1="108" y1="44" x2="108" y2="122" stroke="#D97706" strokeWidth="3" />
          <line x1="130" y1="44" x2="130" y2="122" stroke="#D97706" strokeWidth="3" />
          <line x1="152" y1="44" x2="152" y2="122" stroke="#D97706" strokeWidth="3" />
          <line x1="174" y1="44" x2="174" y2="122" stroke="#D97706" strokeWidth="3" />
          <rect x="44" y="108" width="152" height="18" rx="3" fill="#F5F5F4" stroke="#A8A29E" strokeWidth="1.5" />
          <rect x="40" y="140" width="8" height="16" fill="#92400E" />
          <rect x="192" y="140" width="8" height="16" fill="#92400E" />
        </g>
      );

    case 'stroller':
      return (
        <g>
          <path d="M62 46H82L108 118H168" stroke="#27272A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M96 52C136 42 164 68 164 98H96V52Z" fill="#3F3F46" />
          <rect x="104" y="98" width="54" height="16" rx="4" fill="#F68B1E" />
          <circle cx="96" cy="138" r="14" fill="#FFFFFF" stroke="#27272A" strokeWidth="4" />
          <circle cx="164" cy="138" r="14" fill="#FFFFFF" stroke="#27272A" strokeWidth="4" />
        </g>
      );

    case 'baby-clothing':
      return (
        <g>
          <path d="M72 40L96 32H144L168 40L184 72L160 84L150 66V138C150 144 90 144 90 138V66L80 84L56 72L72 40Z" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="2.5" />
          <circle cx="120" cy="46" r="12" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="2" />
          <rect x="102" y="82" width="36" height="10" rx="4" fill="#F68B1E" fillOpacity="0.35" />
        </g>
      );

    case 'feeding-set':
      return (
        <g>
          <rect x="66" y="54" width="44" height="90" rx="10" fill="#FFFFFF" stroke="#52525B" strokeWidth="2.5" />
          <path d="M74 54L82 32H94L102 54H74Z" fill="#F68B1E" fillOpacity="0.8" />
          <rect x="128" y="42" width="46" height="102" rx="10" fill="#FFFFFF" stroke="#52525B" strokeWidth="2.5" />
          <path d="M136 42L144 22H158L166 42H136Z" fill="#F68B1E" fillOpacity="0.8" />
          <line x1="78" y1="84" x2="94" y2="84" stroke="#A1A1AA" strokeWidth="2" />
          <line x1="78" y1="102" x2="94" y2="102" stroke="#A1A1AA" strokeWidth="2" />
        </g>
      );

    case 'baby-monitor':
      return (
        <g>
          <rect x="44" y="48" width="94" height="84" rx="10" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="54" y="58" width="74" height="52" rx="4" fill="#27272A" />
          <circle cx="170" cy="78" r="24" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2.5" />
          <circle cx="170" cy="78" r="10" fill="#27272A" />
          <circle cx="170" cy="78" r="4" fill="#F68B1E" />
          <rect x="156" y="102" width="28" height="28" rx="4" fill="#E4E4E7" />
        </g>
      );

    case 'suitcase':
      return (
        <g>
          <rect x="98" y="18" width="44" height="32" rx="4" stroke="#27272A" strokeWidth="4" />
          <rect x="70" y="44" width="100" height="104" rx="14" fill="#C2410C" fillOpacity="0.88" stroke="#7C2D12" strokeWidth="2.5" />
          <line x1="96" y1="54" x2="96" y2="138" stroke="#9A3412" strokeWidth="3" />
          <line x1="120" y1="54" x2="120" y2="138" stroke="#9A3412" strokeWidth="3" />
          <line x1="144" y1="54" x2="144" y2="138" stroke="#9A3412" strokeWidth="3" />
          <circle cx="86" cy="154" r="6" fill="#18181B" />
          <circle cx="154" cy="154" r="6" fill="#18181B" />
        </g>
      );

    case 'duffel-bag':
      return (
        <g>
          <path d="M90 54C90 36 150 36 150 54" stroke="#27272A" strokeWidth="4.5" />
          <rect x="44" y="56" width="152" height="84" rx="18" fill="#3F3F46" stroke="#18181B" strokeWidth="2.5" />
          <rect x="64" y="74" width="112" height="46" rx="8" fill="#52525B" />
          <rect x="108" y="88" width="24" height="12" rx="3" fill="#F68B1E" />
        </g>
      );

    case 'packing-cubes':
      return (
        <g>
          <rect x="46" y="46" width="148" height="32" rx="6" fill="#52525B" stroke="#27272A" strokeWidth="2" />
          <rect x="52" y="82" width="136" height="32" rx="6" fill="#71717A" stroke="#27272A" strokeWidth="2" />
          <rect x="58" y="118" width="124" height="30" rx="6" fill="#F68B1E" fillOpacity="0.88" stroke="#9A3412" strokeWidth="2" />
          <line x1="74" y1="62" x2="166" y2="62" stroke="#D4D4D8" strokeWidth="2" strokeDasharray="4 4" />
        </g>
      );

    case 'travel-adapter':
      return (
        <g>
          <rect x="50" y="54" width="66" height="78" rx="10" fill="#27272A" />
          <circle cx="72" cy="82" r="5" fill="#F68B1E" />
          <circle cx="94" cy="82" r="5" fill="#F68B1E" />
          <rect x="78" y="102" width="10" height="14" rx="2" fill="#A1A1AA" />
          <rect x="132" y="44" width="60" height="96" rx="10" fill="#FFFFFF" stroke="#27272A" strokeWidth="2.5" />
          <rect x="144" y="64" width="36" height="14" rx="3" fill="#F68B1E" />
        </g>
      );

    case 'smart-tv':
      return (
        <g>
          <rect x="28" y="34" width="184" height="104" rx="4" fill="#18181B" />
          <rect x="34" y="40" width="172" height="92" rx="2" fill="#27272A" />
          <rect x="50" y="56" width="60" height="58" rx="4" fill="#F68B1E" fillOpacity="0.85" />
          <rect x="118" y="56" width="72" height="26" rx="4" fill="#3F3F46" />
          <rect x="118" y="88" width="72" height="26" rx="4" fill="#3F3F46" />
          <path d="M74 138L62 154M166 138L178 154" stroke="#27272A" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'blender':
      return (
        <g>
          <path d="M84 34H156L146 102H94L84 34Z" fill="#FFFFFF" fillOpacity="0.9" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="88" y="24" width="64" height="10" rx="4" fill="#27272A" />
          <rect x="86" y="102" width="68" height="44" rx="8" fill="#27272A" />
          <circle cx="120" cy="124" r="10" fill="#F68B1E" />
        </g>
      );

    case 'standing-fan':
      return (
        <g>
          <circle cx="120" cy="64" r="38" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="3" />
          <circle cx="120" cy="64" r="12" fill="#F68B1E" />
          <line x1="120" y1="102" x2="120" y2="146" stroke="#3F3F46" strokeWidth="5" />
          <ellipse cx="120" cy="148" rx="34" ry="8" fill="#27272A" />
        </g>
      );

    case 'sneakers':
      return (
        <g>
          <path d="M46 114C46 92 78 68 106 68L134 94H188C196 94 202 104 200 118H46V114Z" fill="#3F3F46" stroke="#18181B" strokeWidth="2" />
          <rect x="44" y="118" width="158" height="16" rx="6" fill="#FFFFFF" stroke="#52525B" strokeWidth="2" />
          <path d="M100 84L118 98" stroke="#F68B1E" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'skincare-set':
      return (
        <g>
          <rect x="58" y="54" width="38" height="88" rx="8" fill="#FFFFFF" stroke="#52525B" strokeWidth="2" />
          <rect x="70" y="38" width="14" height="16" rx="2" fill="#F68B1E" />
          <rect x="108" y="68" width="38" height="74" rx="8" fill="#FFFBEB" stroke="#52525B" strokeWidth="2" />
          <rect x="156" y="84" width="34" height="58" rx="8" fill="#F68B1E" fillOpacity="0.85" />
        </g>
      );

    case 'fitness-mat':
      return (
        <g>
          <ellipse cx="64" cy="96" rx="18" ry="36" fill="#F68B1E" stroke="#9A3412" strokeWidth="2" />
          <rect x="64" y="60" width="114" height="72" rx="4" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="178" cy="96" rx="14" ry="36" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
          <rect x="108" y="60" width="12" height="72" fill="#27272A" />
        </g>
      );

    default:
      return (
        <rect x="64" y="44" width="112" height="92" rx="12" fill="#E4E4E7" stroke="#52525B" strokeWidth="2" />
      );
  }
}
