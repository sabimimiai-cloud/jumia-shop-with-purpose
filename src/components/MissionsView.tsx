import React from 'react';
import { ArrowRight, Plus, Target } from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../utils/formatters';
import { MissionVisual } from './MissionVisual';

export const MissionsView: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-black/[0.08]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F68B1E] mb-1.5">
            Purpose-First Shopping
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            Shopping Missions
          </h1>
          <p className="text-sm sm:text-base text-[#777777] mt-1.5 max-w-2xl">
            Every mission organises only the categories, priorities, and product options that belong to your goal—so you never have to sift through thousands of unrelated items.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('builder', { missionId: 'custom' })}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#222222] hover:bg-black text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F68B1E]" />
          <span>Create Custom Mission</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MISSIONS.map((mission) => (
          <article
            key={mission.id}
            className="bg-white border border-black/[0.08] rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <MissionVisual mission={mission} className="aspect-[4/3] w-full" />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#777777]">
                  <span className="font-medium text-[#222222]/80">
                    {mission.relevantCategories.length} focused categories
                  </span>
                  <span className="font-mono tabular-nums">
                    Typical: {formatNaira(mission.defaultBudget)}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#222222] mt-2">
                  {mission.title}
                </h2>
                <p className="text-sm text-[#777777] mt-1.5 leading-relaxed">
                  {mission.shortDescription}
                </p>
                <p className="text-xs text-[#777777] mt-3 pt-3 border-t border-black/[0.06]">
                  Key areas: {mission.relevantCategories.slice(0, 4).join(' · ')}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('mission-detail', { missionId: mission.id })}
                className="flex-1 py-2.5 px-4 bg-[#F5F5F5] hover:bg-black/10 text-[#222222] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Mission
              </button>
              <button
                type="button"
                onClick={() => navigate('builder', { missionId: mission.id })}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 bg-[#F68B1E] hover:bg-[#E07810] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Build Plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}

        {/* Custom Mission Card */}
        <article className="bg-[#F5F5F5] border border-dashed border-black/20 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-lg bg-white border border-black/[0.08] flex items-center justify-center mb-4">
              <Target className="w-5 h-5 text-[#F68B1E]" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#222222]">
              Custom Mission
            </h2>
            <p className="text-sm text-[#777777] mt-2 leading-relaxed">
              Preparing for something specific—like a family celebration, NYSC camp, studio upgrade, or apartment refresh? Tell us what you are preparing for and set your own budget and categories.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('builder', { missionId: 'custom' })}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#222222] hover:bg-black text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#F68B1E]" />
            <span>Start Custom Mission</span>
          </button>
        </article>
      </div>
    </div>
  );
};
