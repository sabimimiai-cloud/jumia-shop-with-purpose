import React from 'react';
import {
  ClipboardList,
  Compass,
  Home,
  Search,
  ShoppingCart,
  Target,
  User,
} from 'lucide-react';
import { AppView } from '../types/shopping';
import { useStore } from '../context/StoreContext';

const MOBILE_ITEMS: { view: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { view: 'home', label: 'Home', icon: Home },
  { view: 'missions', label: 'Missions', icon: Target },
  { view: 'discover', label: 'Discover', icon: Compass },
  { view: 'cart', label: 'Cart', icon: ShoppingCart },
  { view: 'my-plans', label: 'Plans', icon: ClipboardList },
  { view: 'profile', label: 'Profile', icon: User },
];

export const MobileNav: React.FC = () => {
  const { activeView, navigate, cartCount, plans } = useStore();

  const isNavActive = (view: AppView) => {
    if (view === 'missions' && (activeView === 'missions' || activeView === 'mission-detail' || activeView === 'builder')) {
      return true;
    }
    if (view === 'discover' && (activeView === 'discover' || activeView === 'product-detail' || activeView === 'compare')) {
      return true;
    }
    if (view === 'my-plans' && (activeView === 'my-plans' || activeView === 'plan-workspace')) {
      return true;
    }
    return activeView === view;
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-black/10 h-[56px] px-1 grid grid-cols-6 items-center"
    >
      {MOBILE_ITEMS.map(({ view, label, icon: Icon }) => {
        const active = isNavActive(view);
        const badge =
          view === 'cart' && cartCount > 0
            ? cartCount
            : view === 'my-plans' && plans.length > 0
            ? plans.length
            : 0;

        return (
          <button
            key={view}
            type="button"
            onClick={() => navigate(view)}
            className={`relative flex flex-col items-center justify-center h-full gap-0.5 cursor-pointer transition-colors ${
              active ? 'text-[#F68B1E]' : 'text-[#777777] hover:text-[#222222]'
            }`}
          >
            <div className="relative">
              <Icon className="w-[18px] h-[18px]" />
              {badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[14px] h-[14px] px-1 rounded-full bg-[#F68B1E] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {badge}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium leading-none whitespace-nowrap">
              {label}
            </span>
          </button>
        );
      })}
      <span className="sr-only">
        <Search className="w-4 h-4" />
      </span>
    </nav>
  );
};
