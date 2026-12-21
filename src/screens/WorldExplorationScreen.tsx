import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WorldElement } from '../types/stepverse';

const ELEMENT_EMOJI: Record<WorldElement['type'], string> = { forest: '🌲', house: '🏡', island: '🏝️', waterfall: '🌊', garden: '🌸', castle: '🏰', animal: '🐬', mountain: '🏔️' };

export const WorldExplorationScreen: React.FC = () => {
  const { state, navigate, unlockWorldElement, addSteps } = useApp();
  const world = state.worlds.find((w) => w.id === state.activeWorldId) ?? state.worlds[0];
  const [selectedElement, setSelectedElement] = useState<WorldElement>(world.elements[0]);
  const currentSelected = world.elements.find((e) => e.id === selectedElement.id) ?? world.elements[0];

  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('world')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> All Worlds</button>
        <div className="rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">⚡ {state.user.worldEnergy.toLocaleString()} World Energy</div>
      </div>

      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${world.themeGradient} p-5 shadow-soft`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{world.name}</h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">Mission: {world.missionTitle} {world.missionDone ? '✅' : ''}</p>
          </div>
          <button onClick={() => addSteps(250, 'demo')} className="rounded-2xl bg-white/85 px-3.5 py-2 text-xs font-bold text-indigo-700 shadow-sm hover:bg-white dark:bg-slate-900/80 dark:text-indigo-300">+250 Demo Steps (⚡ +125)</button>
        </div>

        <div className="relative h-72 w-full overflow-hidden rounded-3xl border border-white/60 bg-white/35 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-950/35">
          <svg viewBox="0 0 600 280" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <circle cx="510" cy="54" r="32" fill="#FDE68A" fillOpacity="0.65" />
            <path d="M0 190 Q150 130 310 185 T600 165 L600 280 L0 280 Z" fill={world.accentColor} fillOpacity="0.24" />
            <path d="M0 225 Q180 185 370 220 T600 205 L600 280 L0 280 Z" fill={world.accentColor} fillOpacity="0.38" />
          </svg>
          {world.elements.map((el) => (
            <button
              key={el.id}
              onClick={() => setSelectedElement(el)}
              style={{ left: `${el.xPercent}%`, top: `${el.yPercent}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl px-3 py-2 text-center shadow-md transition hover:scale-110 ${
                el.unlocked ? 'bg-white/95 text-slate-900 ring-2 ring-emerald-400 dark:bg-slate-900 dark:text-white' : 'bg-slate-200/85 text-slate-600 ring-1 ring-slate-300 dark:bg-slate-800/85 dark:text-slate-300'
              } ${currentSelected.id === el.id ? 'scale-110 ring-4 ring-indigo-400' : ''}`}
            >
              <div className="text-2xl leading-none">{ELEMENT_EMOJI[el.type]}</div>
              <div className="mt-1 whitespace-nowrap text-[10px] font-extrabold">{el.unlocked ? el.name : `🔒 ${el.energyCost}`}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-2xl dark:bg-indigo-950">{ELEMENT_EMOJI[currentSelected.type]}</span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">{currentSelected.name}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{currentSelected.discoveryFact}</p>
            </div>
          </div>
          {currentSelected.unlocked ? (
            <span className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-50 px-4 py-2 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><CheckCircle2 className="h-4 w-4" /> Built & Thriving</span>
          ) : (
            <button onClick={() => unlockWorldElement(world.id, currentSelected.id)} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-emerald-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-soft transition hover:opacity-95">
              <Zap className="h-4 w-4" /> Build Discovery (⚡ {currentSelected.energyCost})
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {world.elements.map((el) => (
          <button key={el.id} onClick={() => setSelectedElement(el)} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3"><span className="text-xl">{ELEMENT_EMOJI[el.type]}</span><div><div className="text-xs font-extrabold text-slate-900 dark:text-white">{el.name}</div><div className="text-[11px] capitalize text-slate-500">{el.type}</div></div></div>
            {el.unlocked ? <Sparkles className="h-4 w-4 text-emerald-500" /> : <span className="rounded-xl bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">⚡ {el.energyCost}</span>}
          </button>
        ))}
      </div>
    </div>
  );
};