import React, { useState } from 'react';
import { Check, RotateCcw, User } from 'lucide-react';
import { ALL_CATEGORIES, CategoryName, PricePreference } from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';

export const ProfileView: React.FC = () => {
  const {
    profile,
    updateProfile,
    plans,
    navigate,
    resetLocalDemoData,
    returnToCover,
    showToast,
  } = useStore();

  const [nameInput, setNameInput] = useState(profile.displayName);
  const [budgetInput, setBudgetInput] = useState(profile.defaultBudget);
  const [confirmReset, setConfirmReset] = useState(false);

  const togglePreferredCategory = (cat: CategoryName) => {
    updateProfile((prev) => {
      const exists = prev.preferredCategories.includes(cat);
      return {
        ...prev,
        preferredCategories: exists
          ? prev.preferredCategories.filter((c) => c !== cat)
          : [...prev.preferredCategories, cat],
      };
    });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile((prev) => ({
      ...prev,
      displayName: nameInput.trim() || 'Shopper',
      defaultBudget: Math.max(5000, Number(budgetInput) || 100000),
    }));
    showToast('Shopping preferences saved locally');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="pb-5 border-b border-black/[0.08] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] border border-black/[0.08] flex items-center justify-center shrink-0">
            <User className="w-6 h-6 text-[#F68B1E]" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#222222]">
              {profile.displayName || 'Shopper'}
            </h1>
            <p className="text-xs text-[#777777] mt-0.5">
              Local concept profile · Preferences are stored only in your browser
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={returnToCover}
          className="text-xs font-semibold text-[#777777] hover:text-[#222222] cursor-pointer"
        >
          View Opening Cover
        </button>
      </div>

      <form onSubmit={handleSaveProfile} className="bg-white border border-black/[0.08] rounded-2xl p-6 space-y-6">
        <h2 className="font-display text-lg font-bold text-[#222222]">
          Shopping Preferences & Settings
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="profile-name" className="block text-xs font-semibold text-[#222222] mb-1.5">
              Display Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter display name"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E] focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="profile-budget" className="block text-xs font-semibold text-[#222222] mb-1.5">
              Default Plan Budget (₦)
            </label>
            <input
              id="profile-budget"
              type="number"
              min={5000}
              step={5000}
              value={budgetInput}
              onChange={(e) => setBudgetInput(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E] focus:bg-white tabular-nums"
            />
            <p className="text-[11px] text-[#777777] mt-1 tabular-nums">
              Current default: {formatNaira(budgetInput)}
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="profile-price-pref" className="block text-xs font-semibold text-[#222222] mb-1.5">
            Default Price Focus
          </label>
          <select
            id="profile-price-pref"
            value={profile.pricePreference}
            onChange={(e) =>
              updateProfile((prev) => ({
                ...prev,
                pricePreference: e.target.value as PricePreference,
              }))
            }
            className="w-full sm:w-64 px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
          >
            <option value="value">Value First (Budget-Conscious)</option>
            <option value="balanced">Balanced (Value & Features)</option>
            <option value="premium">Higher Spec First</option>
          </select>
        </div>

        <label className="flex items-start gap-3 cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={profile.showBufferGuidance}
            onChange={(e) =>
              updateProfile((prev) => ({
                ...prev,
                showBufferGuidance: e.target.checked,
              }))
            }
            className="mt-0.5 accent-[#F68B1E] w-4 h-4 cursor-pointer"
          />
          <div>
            <span className="text-sm font-semibold text-[#222222] block">
              Recommend a 10% spending buffer by default
            </span>
            <span className="text-xs text-[#777777]">
              Shows advisory reserve guidance inside new shopping plans without deducting from your budget.
            </span>
          </div>
        </label>

        <div className="pt-2 border-t border-black/[0.06]">
          <p className="text-xs font-semibold text-[#222222] mb-2.5">
            Preferred Shopping Categories
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map((cat) => {
              const selected = profile.preferredCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => togglePreferredCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#222222] text-white border-[#222222]'
                      : 'bg-white text-[#222222] border-black/15 hover:border-black/30'
                  }`}
                >
                  {selected && <Check className="w-3 h-3 text-[#F68B1E]" />}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </form>

      {/* Saved Plans Link */}
      <section className="bg-[#F5F5F5] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#222222]">
            Saved Plans ({plans.length})
          </h2>
          <p className="text-xs text-[#777777] mt-0.5">
            Review, edit, or duplicate your locally stored shopping plans.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('my-plans')}
          className="px-4 py-2 bg-white border border-black/15 hover:border-[#F68B1E] text-xs font-semibold text-[#222222] rounded-lg cursor-pointer self-start sm:self-auto"
        >
          Go to My Plans
        </button>
      </section>

      {/* Local Data Reset */}
      <section className="border border-black/[0.08] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-sm font-bold text-[#222222]">
            Reset Prototype Storage
          </h2>
          <p className="text-xs text-[#777777] mt-0.5">
            Clears your locally saved plans, cart items, comparisons, and custom preferences.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-red-700 border border-red-200 hover:bg-red-50 rounded-lg cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Local Data</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetLocalDemoData();
                setNameInput('Shopper');
                setBudgetInput(250000);
                setConfirmReset(false);
              }}
              className="px-3.5 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Confirm Clear
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3.5 py-2 bg-[#F5F5F5] text-[#222222] text-xs font-semibold rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
