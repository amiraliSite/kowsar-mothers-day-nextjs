'use client';

import { Flame, Gift, Home, Layers, RotateCw } from 'lucide-react';
import type { Dictionary } from '@/data/i18n';

interface MobileBottomNavProps {
  dict: Dictionary;
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function MobileBottomNav({
  dict,
  activeSection,
  onNavigate,
}: MobileBottomNavProps) {
  const tabs = [
    { id: 'sanctuary', label: dict.nav.sanctuary, Icon: Home },
    { id: 'gallery', label: dict.nav.slider, Icon: Layers },
    { id: 'virtues', label: dict.nav.flipCards, Icon: RotateCw },
    { id: 'studio', label: dict.nav.studio, Icon: Gift },
    { id: 'tributes', label: dict.nav.tributes, Icon: Flame },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#B6832C]/25 dark:border-[#E6BE74]/25 bg-[#FBF8F1]/92 dark:bg-[#07110D]/92 backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.18)]"
    >
      <div className="mx-auto flex h-14 max-w-md items-center justify-around px-1">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`relative flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-medium transition cursor-pointer ${
                isActive
                  ? 'text-[#B6832C] dark:text-[#FBE6B2]'
                  : 'text-[#4A5E54] dark:text-[#98A99F]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 h-[2.5px] w-7 rounded-full bg-[#B6832C] dark:bg-[#E6BE74] shadow-[0_0_10px_rgba(230,190,116,0.9)]" />
              )}
              <Icon className="h-4 w-4" />
              <span className="truncate max-w-[64px]">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
