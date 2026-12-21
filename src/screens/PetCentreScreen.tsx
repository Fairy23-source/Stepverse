import React, { useState } from 'react';
import { ArrowLeft, Egg, Heart, Sparkles, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PetSprite } from '../components/Illustrations';

const ACCESSORIES = ['Bell Collar', 'Starlight Crown', 'Trail Bandana', 'Leaf Hat', 'Rainbow Cloud Wings'];

export const PetCentreScreen: React.FC = () => {
  const { state, selectPet, feedPet, renamePet, equipPetAccessory, navigate } = useApp();
  const activePet = state.pets.find((p) => p.id === state.activePetId) ?? state.pets[0];
  const [nameInput, setNameInput] = useState(activePet.name);
  const stageLabel = activePet.stage === 1 ? 'Baby Companion' : activePet.stage === 2 ? 'Adventurer Teen' : 'Mythic Guardian';

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('world')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Explore Hub</button>
        <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">{state.pets.filter((p) => p.unlocked).length}/{state.pets.length} Pets Collected</span>
      </div>

      <div className="rounded-3xl bg-gradient-to-br from-purple-100 via-pink-50 to-sky-100 p-6 shadow-soft dark:from-purple-950/70 dark:via-slate-900 dark:to-indigo-950/60">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-3xl bg-white/80 shadow-inner dark:bg-slate-900/80">
            <PetSprite category={activePet.category} stage={activePet.stage} size={130} animated={!state.accessibility.reducedMotion} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="rounded-full bg-white/80 px-3 py-0.5 text-[11px] font-extrabold text-purple-700 dark:bg-slate-800 dark:text-purple-300">{activePet.rarity} • {stageLabel}</span>
              <span className="rounded-full bg-pink-100 px-3 py-0.5 text-[11px] font-extrabold text-pink-700 dark:bg-pink-950 dark:text-pink-300">🎀 {activePet.accessory}</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900 dark:text-white">{activePet.name} — {activePet.species}</h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">{activePet.personality} • {activePet.stepsContributed.toLocaleString()} steps walked together</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200"><span>Happiness</span><span>❤️ {activePet.happiness}%</span></div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/80 dark:bg-slate-800"><div style={{ width: `${activePet.happiness}%` }} className="h-full rounded-full bg-pink-500 transition-all" /></div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <button onClick={() => feedPet(activePet.id)} className="inline-flex items-center gap-1.5 rounded-2xl bg-pink-500 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-pink-600"><Heart className="h-4 w-4" /> Feed Treat (🪙 20)</button>
              <div className="flex items-center gap-1.5">
                <input type="text" value={nameInput} onChange={(e) => setNameInput(e.target.value)} className="w-28 rounded-xl border border-white bg-white/90 px-3 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
                <button onClick={() => renamePet(activePet.id, nameInput)} className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white dark:bg-white dark:text-slate-900">Rename</button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5 border-t border-white/60 pt-4 dark:border-slate-800">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300"><Tag className="h-3.5 w-3.5" /> Pet Accessories & Outfits</div>
          <div className="flex flex-wrap gap-2">
            {ACCESSORIES.map((acc) => (
              <button key={acc} onClick={() => equipPetAccessory(activePet.id, acc)} className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${activePet.accessory === acc ? 'bg-purple-600 text-white' : 'bg-white/80 text-slate-700 hover:bg-white dark:bg-slate-800 dark:text-slate-200'}`}>{acc}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><Egg className="h-5 w-5 text-amber-500" /> Mystery Egg Hatchery</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {state.eggs.map((egg) => {
            const pct = Math.min(100, Math.round((egg.stepsProgress / egg.stepsRequired) * 100));
            return (
              <div key={egg.id} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <div className="flex items-center justify-between"><span className="text-sm font-extrabold text-slate-900 dark:text-white">🥚 {egg.name}</span><span className="text-xs font-bold text-indigo-600 dark:text-indigo-300">{egg.hatched ? 'Hatched!' : `${pct}%`}</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-amber-400" /></div>
                <div className="mt-1.5 text-[11px] text-slate-500">{egg.stepsProgress.toLocaleString()} / {egg.stepsRequired.toLocaleString()} steps walked</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><Sparkles className="h-5 w-5 text-purple-500" /> Companion Collection</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {state.pets.map((pet) => (
            <button key={pet.id} disabled={!pet.unlocked} onClick={() => { selectPet(pet.id); setNameInput(pet.name); }} className={`flex flex-col items-center rounded-2xl border p-4 text-center transition ${!pet.unlocked ? 'cursor-not-allowed border-slate-100 bg-slate-50 opacity-60 dark:border-slate-800 dark:bg-slate-800/40' : pet.id === activePet.id ? 'border-purple-500 bg-purple-50/70 dark:bg-purple-950/40' : 'border-slate-200 hover:border-purple-300 dark:border-slate-700'}`}>
              <PetSprite category={pet.category} stage={pet.stage} size={68} animated={false} />
              <div className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">{pet.unlocked ? pet.name : `🔒 ${pet.species}`}</div>
              <div className="text-[10px] uppercase text-slate-500">{pet.category} • {pet.rarity}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};