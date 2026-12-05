import React, { useState } from 'react';
import { MissionDefinition } from '../types/shopping';
import { Baby, Percent } from 'lucide-react';

interface MissionVisualProps {
  mission: MissionDefinition;
  className?: string;
}

export const MissionVisual: React.FC<MissionVisualProps> = ({ mission, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (mission.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F5F5F5] ${className}`}>
        <img
          src={mission.imageUrl}
          alt={mission.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Dedicated editorial graphic compositions for missions without photographic slots
  if (mission.id === 'new-baby') {
    return (
      <div
        className={`relative overflow-hidden bg-[#FAF6F1] flex items-center justify-center ${className}`}
        role="img"
        aria-label={mission.title}
      >
        <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
          <rect width="320" height="240" fill="#FAF6F1" />
          <rect x="0" y="182" width="320" height="58" fill="#F2ECE4" />
          <rect x="68" y="72" width="184" height="110" rx="6" fill="#FFFFFF" stroke="#C49A6C" strokeWidth="3.5" />
          <line x1="98" y1="72" x2="98" y2="160" stroke="#D8B894" strokeWidth="3" />
          <line x1="126" y1="72" x2="126" y2="160" stroke="#D8B894" strokeWidth="3" />
          <line x1="154" y1="72" x2="154" y2="160" stroke="#D8B894" strokeWidth="3" />
          <line x1="182" y1="72" x2="182" y2="160" stroke="#D8B894" strokeWidth="3" />
          <line x1="210" y1="72" x2="210" y2="160" stroke="#D8B894" strokeWidth="3" />
          <rect x="74" y="146" width="172" height="18" rx="3" fill="#F68B1E" fillOpacity="0.18" />
          <circle cx="246" cy="54" r="18" fill="#F68B1E" fillOpacity="0.15" />
        </svg>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-[#777777]">
          <Baby className="w-3.5 h-3.5 text-[#F68B1E]" />
          <span>Nursery & Care Essentials</span>
        </div>
      </div>
    );
  }

  // Shop on a Budget visual
  return (
    <div
      className={`relative overflow-hidden bg-[#F5F5F5] flex items-center justify-center ${className}`}
      role="img"
      aria-label={mission.title}
    >
      <svg viewBox="0 0 320 240" className="w-full h-full" fill="none">
        <rect width="320" height="240" fill="#F5F5F5" />
        <rect x="44" y="44" width="232" height="152" rx="10" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="2" />
        <rect x="64" y="68" width="120" height="12" rx="4" fill="#222222" />
        <rect x="64" y="92" width="192" height="10" rx="5" fill="#E5E5E5" />
        <rect x="64" y="92" width="136" height="10" rx="5" fill="#F68B1E" />
        <rect x="64" y="120" width="88" height="48" rx="6" fill="#F9F9F9" stroke="#E5E5E5" />
        <rect x="164" y="120" width="92" height="48" rx="6" fill="#FFF7ED" stroke="#F68B1E" strokeOpacity="0.4" />
        <text x="76" y="149" fill="#222222" fontSize="14" fontWeight="700" fontFamily="monospace">
          ₦100,000
        </text>
        <text x="176" y="149" fill="#F68B1E" fontSize="14" fontWeight="700" fontFamily="monospace">
          On Target
        </text>
      </svg>
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-[#777777]">
        <Percent className="w-3.5 h-3.5 text-[#F68B1E]" />
        <span>Budget-First Planning</span>
      </div>
    </div>
  );
};
