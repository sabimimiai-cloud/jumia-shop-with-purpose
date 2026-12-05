import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { getMissionById, MISSIONS } from '../data/missions';
import { PRODUCTS } from '../data/products';
import {
  ALL_CATEGORIES,
  CategoryName,
  MissionId,
  PricePreference,
} from '../types/shopping';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { generateShoppingPlanFromBuilder } from '../utils/planEngine';

const STEPS = [
  'Select Mission',
  'Set Budget',
  'Select Priorities',
  'Set Preferences',
  'Build Plan',
];

const FEATURE_OPTIONS = [
  'Energy efficiency',
  'Compact / Space-saving',
  'Long-term durability',
  'Fast delivery / Ready bundle',
  'Ergonomic comfort',
  'Carry-on / Portable',
];

export const MissionBuilder: React.FC = () => {
  const { selectedMissionId, navigate, createOrActivatePlan, showToast } = useStore();

  const [step, setStep] = useState<number>(1);
  const [missionId, setMissionId] = useState<MissionId>(selectedMissionId || 'new-home');

  // Custom mission fields (Part 8)
  const [customTitle, setCustomTitle] = useState('');
  const [customGoal, setCustomGoal] = useState('');
  const [customCategories, setCustomCategories] = useState<CategoryName[]>([
    'Home and Furniture',
    'Electronics',
  ]);
  const [customMattersMost, setCustomMattersMost] = useState('');

  const missionDef = missionId !== 'custom' ? getMissionById(missionId) : undefined;

  const [budgetInput, setBudgetInput] = useState<number>(
    missionDef?.defaultBudget ?? 250000
  );
  const [priorities, setPriorities] = useState<string[]>(
    missionDef ? missionDef.suggestedPriorities.slice(0, 4) : ['Home and Furniture']
  );

  // Step 4 Preferences
  const [priceRange, setPriceRange] = useState<PricePreference>('balanced');
  const [importantFeatures, setImportantFeatures] = useState<string[]>([]);
  const [brandPreference, setBrandPreference] = useState<string>('');
  const [targetQuantity, setTargetQuantity] = useState<number>(1);
  const [notes, setNotes] = useState<string>('');

  // Sync defaults when user switches mission in Step 1
  const handleSelectMission = (nextId: MissionId) => {
    setMissionId(nextId);
    if (nextId === 'custom') {
      setBudgetInput(200000);
      setPriorities(customCategories.length > 0 ? customCategories : ['Home and Furniture']);
    } else {
      const def = getMissionById(nextId);
      if (def) {
        setBudgetInput(def.defaultBudget);
        setPriorities(def.suggestedPriorities.slice(0, 4));
      }
    }
  };

  useEffect(() => {
    if (selectedMissionId) {
      handleSelectMission(selectedMissionId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMissionId]);

  const availableBrands = useMemo(() => {
    const relevant =
      missionId === 'custom'
        ? PRODUCTS.filter((p) =>
            customCategories.length > 0 ? customCategories.includes(p.category) : true
          )
        : PRODUCTS.filter((p) =>
            p.missionTags.includes(missionId as Exclude<MissionId, 'custom'>)
          );
    const set = new Set<string>();
    relevant.forEach((p) => {
      if (p.brand) set.add(p.brand);
    });
    return Array.from(set).sort();
  }, [missionId, customCategories]);

  const priorityOptions = useMemo(() => {
    if (missionId === 'custom') {
      return customCategories.length > 0 ? customCategories : ALL_CATEGORIES;
    }
    return missionDef?.suggestedPriorities ?? [];
  }, [missionId, missionDef, customCategories]);

  const togglePriority = (label: string) => {
    setPriorities((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const toggleCustomCategory = (cat: CategoryName) => {
    setCustomCategories((prev) => {
      const next = prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat];
      if (missionId === 'custom') {
        setPriorities(next);
      }
      return next;
    });
  };

  const toggleFeature = (feature: string) => {
    setImportantFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const handleBuildPlan = () => {
    const combinedNotes = [customMattersMost, notes].filter(Boolean).join(' — ');
    const plan = generateShoppingPlanFromBuilder({
      missionId,
      customTitle: customTitle.trim() || 'Custom Shopping Mission',
      customGoal: customGoal.trim(),
      customCategories,
      budget: Math.max(5000, budgetInput),
      priorities: priorities.length > 0 ? priorities : priorityOptions.slice(0, 3),
      preferences: {
        priceRange,
        importantFeatures,
        brandPreference,
        targetQuantity,
        notes: combinedNotes,
      },
    });

    createOrActivatePlan(plan);
    showToast('Your shopping plan is coming together');
    navigate('plan-workspace', { planId: plan.id });
  };

  const canProceedStep1 =
    missionId !== 'custom' || (customTitle.trim().length > 0 && customCategories.length > 0);
  const canProceedStep2 = budgetInput >= 5000;
  const canProceedStep3 = priorities.length > 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header & Back */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => navigate('missions')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] hover:text-[#222222] cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Missions</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            Shopping Mission Builder
          </h1>
          <p className="text-sm text-[#777777] mt-1">
            Organise your priorities and Naira budget step by step. You can move back and edit any choice.
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-[#F68B1E] tabular-nums shrink-0">
          Step {step} of {STEPS.length}
        </span>
      </div>

      {/* Clear 5-Step Progress Indicator */}
      <nav aria-label="Mission builder progress" className="grid grid-cols-5 gap-2">
        {STEPS.map((label, idx) => {
          const stepNumber = idx + 1;
          const isCompleted = step > stepNumber;
          const isCurrent = step === stepNumber;
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (stepNumber < step) setStep(stepNumber);
              }}
              disabled={stepNumber > step}
              className={`text-left pt-2.5 border-t-2 transition-colors ${
                isCurrent
                  ? 'border-[#F68B1E] text-[#222222]'
                  : isCompleted
                  ? 'border-[#222222] text-[#222222] cursor-pointer'
                  : 'border-black/10 text-[#777777] cursor-not-allowed'
              }`}
            >
              <span className="block font-mono text-[11px] tabular-nums">
                0{stepNumber}
              </span>
              <span className="block text-xs font-semibold truncate mt-0.5">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Step Panels */}
      <div className="bg-white border border-black/[0.08] rounded-2xl p-6 sm:p-8">
        {/* STEP 1 — SELECT YOUR MISSION */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#222222]">
                Step 1 — Select Your Mission
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Choose one of our curated life-event missions or create your own custom mission.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {MISSIONS.map((m) => {
                const selected = missionId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMission(m.id)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? 'border-[#F68B1E] bg-[#FFF9F2] ring-1 ring-[#F68B1E]'
                        : 'border-black/10 bg-white hover:border-black/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-[#222222]">
                        {m.title}
                      </span>
                      {selected && <Check className="w-4 h-4 text-[#F68B1E] shrink-0" />}
                    </div>
                    <p className="text-xs text-[#777777] mt-1.5 leading-relaxed">
                      {m.shortDescription}
                    </p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleSelectMission('custom')}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  missionId === 'custom'
                    ? 'border-[#F68B1E] bg-[#FFF9F2] ring-1 ring-[#F68B1E]'
                    : 'border-dashed border-black/25 bg-[#F5F5F5] hover:border-black/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-[#222222]">
                    Custom Mission
                  </span>
                  {missionId === 'custom' && (
                    <Check className="w-4 h-4 text-[#F68B1E] shrink-0" />
                  )}
                </div>
                <p className="text-xs text-[#777777] mt-1.5 leading-relaxed">
                  Organise a custom event, room upgrade, or personalised shopping list.
                </p>
              </button>
            </div>

            {/* Custom Mission Questions (Part 8) */}
            {missionId === 'custom' && (
              <div className="mt-6 pt-6 border-t border-black/[0.08] space-y-5">
                <div>
                  <h3 className="font-display text-base font-bold text-[#222222]">
                    Tell us about your custom mission
                  </h3>
                  <p className="text-xs text-[#777777] mt-0.5">
                    Answer a few quick questions so we can tailor your shopping plan.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custom-preparing-for"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      What are you preparing for? *
                    </label>
                    <input
                      id="custom-preparing-for"
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="e.g., Moving to a Studio in Yaba"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-matters-most"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      What matters most to you?
                    </label>
                    <input
                      id="custom-matters-most"
                      type="text"
                      value={customMattersMost}
                      onChange={(e) => setCustomMattersMost(e.target.value)}
                      placeholder="e.g., Low power draw and compact size"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-goal-notes"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Brief goal summary (optional)
                  </label>
                  <input
                    id="custom-goal-notes"
                    type="text"
                    value={customGoal}
                    onChange={(e) => setCustomGoal(e.target.value)}
                    placeholder="e.g., Setting up essential sleep and kitchen basics on one budget"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E] focus:bg-white"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#222222] mb-2">
                    Which product categories do you need? *
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_CATEGORIES.map((cat) => {
                      const active = customCategories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleCustomCategory(cat)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#222222] text-white border-[#222222]'
                              : 'bg-white text-[#222222] border-black/15 hover:border-black/30'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2 — SET YOUR BUDGET */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#222222]">
                Step 2 — Set Your Budget
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Enter your spending limit in Nigerian Naira (₦). We’ll track every item against this ceiling.
              </p>
            </div>

            <div className="bg-[#F5F5F5] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                  Selected Budget
                </p>
                <p className="font-mono text-3xl sm:text-4xl font-bold text-[#F68B1E] mt-1 tabular-nums">
                  {formatNaira(budgetInput)}
                </p>
              </div>
              <div className="w-full sm:w-64">
                <label htmlFor="builder-budget-input" className="block text-xs font-medium text-[#777777] mb-1">
                  Enter exact Naira amount
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-semibold text-[#222222]">
                    ₦
                  </span>
                  <input
                    id="builder-budget-input"
                    type="number"
                    min={5000}
                    step={5000}
                    value={budgetInput}
                    onChange={(e) => setBudgetInput(Math.max(0, Number(e.target.value)))}
                    className="w-full pl-8 pr-4 py-2.5 bg-white border border-black/15 rounded-lg font-mono text-base font-semibold text-[#222222] outline-none focus:border-[#F68B1E] tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#777777] mb-2.5">
                Quick Budget Presets
              </p>
              <div className="flex flex-wrap gap-2.5">
                {(missionDef?.budgetPresets ?? [100000, 250000, 500000, 800000]).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBudgetInput(preset)}
                    className={`px-4 py-2 text-sm font-mono font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                      budgetInput === preset
                        ? 'bg-[#F68B1E] text-white border-[#F68B1E]'
                        : 'bg-white text-[#222222] border-black/15 hover:border-[#F68B1E]'
                    }`}
                  >
                    {formatNaira(preset)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 — SELECT YOUR PRIORITIES */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#222222]">
                Step 3 — Select Your Priorities
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Pick the essentials you want included in your {missionId === 'custom' ? customTitle || 'custom' : missionDef?.title} plan. Select as many as you need.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {priorityOptions.map((priority) => {
                const selected = priorities.includes(priority);
                return (
                  <button
                    key={priority}
                    type="button"
                    onClick={() => togglePriority(priority)}
                    className={`p-4 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#F68B1E] bg-[#FFF9F2] text-[#222222]'
                        : 'border-black/10 bg-white text-[#222222] hover:border-black/25'
                    }`}
                  >
                    <span className="text-sm font-semibold">{priority}</span>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                        selected
                          ? 'bg-[#F68B1E] border-[#F68B1E] text-white'
                          : 'border-black/20 bg-white'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#777777]">
              Selected: <span className="font-semibold text-[#222222]">{priorities.length}</span>{' '}
              {priorities.length === 1 ? 'priority' : 'priorities'}
            </p>
          </div>
        )}

        {/* STEP 4 — SET YOUR PREFERENCES */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#222222]">
                Step 4 — Set Your Preferences
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Fine-tune how we prioritise product suggestions for your budget.
              </p>
            </div>

            {/* Price tier */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#777777] mb-2.5">
                Preferred Price Focus
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    { id: 'value', label: 'Value First', desc: 'Stretch your Naira across more items' },
                    { id: 'balanced', label: 'Balanced', desc: 'Blend affordability and specifications' },
                    { id: 'premium', label: 'Higher Spec', desc: 'Prioritise top capacity & build' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPriceRange(opt.id)}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      priceRange === opt.id
                        ? 'border-[#F68B1E] bg-[#FFF9F2]'
                        : 'border-black/10 bg-white hover:border-black/25'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#222222]">{opt.label}</p>
                    <p className="text-xs text-[#777777] mt-0.5">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Important features */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#777777] mb-2.5">
                Important Features (Optional)
              </p>
              <div className="flex flex-wrap gap-2">
                {FEATURE_OPTIONS.map((feat) => {
                  const active = importantFeatures.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#222222] text-white border-[#222222]'
                          : 'bg-white text-[#222222] border-black/15 hover:border-black/30'
                      }`}
                    >
                      {feat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Brand & Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="pref-brand" className="block text-xs font-semibold text-[#222222] mb-1.5">
                  Preferred Brand (Optional)
                </label>
                <select
                  id="pref-brand"
                  value={brandPreference}
                  onChange={(e) => setBrandPreference(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
                >
                  <option value="">Any brand</option>
                  {availableBrands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pref-qty" className="block text-xs font-semibold text-[#222222] mb-1.5">
                  Default Quantity per Priority
                </label>
                <select
                  id="pref-qty"
                  value={targetQuantity}
                  onChange={(e) => setTargetQuantity(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E]"
                >
                  <option value={1}>1 unit per item</option>
                  <option value={2}>2 units per item (when within budget)</option>
                  <option value={3}>3 units per item (when within budget)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="pref-notes" className="block text-xs font-semibold text-[#222222] mb-1.5">
                Optional Planning Notes
              </label>
              <textarea
                id="pref-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Buying items in two phases or prioritising bedroom setup first..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F5] border border-black/10 rounded-lg outline-none focus:border-[#F68B1E] focus:bg-white"
              />
            </div>
          </div>
        )}

        {/* STEP 5 — BUILD MY SHOPPING PLAN */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#222222]">
                Step 5 — Review & Build My Shopping Plan
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Review your selections below. Once generated, you can swap items, adjust quantities, or update your budget anytime.
              </p>
            </div>

            <div className="bg-[#F5F5F5] rounded-xl p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#777777] uppercase tracking-wider font-medium">Mission</p>
                  <p className="font-display text-base font-bold text-[#222222] mt-0.5">
                    {missionId === 'custom'
                      ? customTitle || 'Custom Mission'
                      : missionDef?.title}
                  </p>
                  {customGoal && (
                    <p className="text-xs text-[#777777] mt-0.5">{customGoal}</p>
                  )}
                </div>

                <div>
                  <p className="text-xs text-[#777777] uppercase tracking-wider font-medium">
                    Target Budget
                  </p>
                  <p className="font-mono text-xl font-bold text-[#F68B1E] mt-0.5 tabular-nums">
                    {formatNaira(budgetInput)}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-black/[0.08]">
                <p className="text-xs text-[#777777] uppercase tracking-wider font-medium">
                  Selected Priorities ({priorities.length})
                </p>
                <p className="text-sm font-medium text-[#222222] mt-1">
                  {priorities.join(' · ')}
                </p>
              </div>

              <div className="pt-3 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div>
                  <span className="text-xs text-[#777777] block">Price Focus</span>
                  <span className="font-medium capitalize text-[#222222]">{priceRange}</span>
                </div>
                <div>
                  <span className="text-xs text-[#777777] block">Brand Preference</span>
                  <span className="font-medium text-[#222222]">
                    {brandPreference || 'Any brand'}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#777777] block">Target Quantity</span>
                  <span className="font-medium text-[#222222] tabular-nums">
                    {targetQuantity} per priority
                  </span>
                </div>
              </div>

              {(importantFeatures.length > 0 || notes || customMattersMost) && (
                <div className="pt-3 border-t border-black/[0.08] text-xs text-[#777777] space-y-1">
                  {importantFeatures.length > 0 && (
                    <p>
                      Features: <span className="text-[#222222]">{importantFeatures.join(', ')}</span>
                    </p>
                  )}
                  {(customMattersMost || notes) && (
                    <p>
                      Notes:{' '}
                      <span className="text-[#222222]">
                        {[customMattersMost, notes].filter(Boolean).join(' — ')}
                      </span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Wizard Footer Navigation */}
        <div className="mt-8 pt-6 border-t border-black/[0.08] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              if (step > 1) setStep((s) => s - 1);
              else navigate('missions');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#222222] bg-[#F5F5F5] hover:bg-black/10 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{step === 1 ? 'Cancel' : 'Back'}</span>
          </button>

          {step < 5 ? (
            <button
              type="button"
              disabled={
                (step === 1 && !canProceedStep1) ||
                (step === 2 && !canProceedStep2) ||
                (step === 3 && !canProceedStep3)
              }
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-[#F68B1E] hover:bg-[#E07810] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleBuildPlan}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#F68B1E] hover:bg-[#E07810] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Build My Shopping Plan</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
