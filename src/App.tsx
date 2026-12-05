import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { OpeningCover } from './components/OpeningCover';
import { HeaderNav } from './components/HeaderNav';
import { MobileNav } from './components/MobileNav';
import { HomeDashboard } from './components/HomeDashboard';
import { MissionsView } from './components/MissionsView';
import { MissionDetailView } from './components/MissionDetailView';
import { MissionBuilder } from './components/MissionBuilder';
import { PlanWorkspace } from './components/PlanWorkspace';
import { DiscoverView } from './components/DiscoverView';
import { ProductDetailView } from './components/ProductDetailView';
import { CompareView } from './components/CompareView';
import { CartView } from './components/CartView';
import { MyPlansView } from './components/MyPlansView';
import { ProfileView } from './components/ProfileView';
import { SearchResultsView } from './components/SearchResultsView';

const AppShell: React.FC = () => {
  const { hasEnteredApp, activeView, toast, returnToCover } = useStore();

  if (!hasEnteredApp) {
    return <OpeningCover />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeDashboard />;
      case 'missions':
        return <MissionsView />;
      case 'mission-detail':
        return <MissionDetailView />;
      case 'builder':
        return <MissionBuilder />;
      case 'plan-workspace':
        return <PlanWorkspace />;
      case 'discover':
        return <DiscoverView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'compare':
        return <CompareView />;
      case 'cart':
        return <CartView />;
      case 'my-plans':
        return <MyPlansView />;
      case 'profile':
        return <ProfileView />;
      case 'search':
        return <SearchResultsView />;
      default:
        return <HomeDashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222] pb-20 lg:pb-0">
      <HeaderNav />

      <main className="flex-1 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        {renderView()}
      </main>

      <footer className="border-t border-black/[0.08] bg-[#F5F5F5] mt-12">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#777777]">
          <div>
            <p className="font-semibold text-[#222222]">
              JUMIA — Shop With Purpose · Find what you need. Make every choice count.
            </p>
            <p className="mt-1">
              Independent concept experience. Not affiliated with Jumia. Demonstration catalogue and illustrative Naira prices only.
            </p>
          </div>
          <button
            type="button"
            onClick={returnToCover}
            className="font-semibold text-[#F68B1E] hover:underline cursor-pointer shrink-0"
          >
            View Opening Cover
          </button>
        </div>
      </footer>

      <MobileNav />

      {/* Action Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 bg-[#222222] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-medium max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F68B1E] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
