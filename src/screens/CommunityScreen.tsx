import React, { useState } from 'react';
import { Heart, Shield, Trophy, UserPlus, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AvatarBadge } from '../components/Illustrations';

export const CommunityScreen: React.FC = () => {
  const { state, cheerFriend, addFriendByName, navigate } = useApp();
  const [friendName, setFriendName] = useState('');
  const [isFamily, setIsFamily] = useState(true);
  const [showLeaderboard, setShowLeaderboard] = useState(!state.user.parentManaged);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendName.trim()) return;
    addFriendByName(friendName, isFamily);
    setFriendName('');
  };

  const sortedLeaderboard = [...state.friends].sort((a, b) => b.weeklySteps - a.weeklySteps);

  return (
    <div className="space-y-6 pb-8">
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => navigate('community')} className="flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-sm"><Users className="h-4 w-4" /> Friends & Circle</button>
        <button onClick={() => navigate('family')} className="flex items-center justify-center gap-2 rounded-2xl bg-white py-3 text-xs font-bold text-slate-700 shadow-sm hover:bg-pink-50 dark:bg-slate-900 dark:text-slate-200">❤️ Family Challenges</button>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
        <Shield className="mt-0.5 h-4 w-4 shrink-0" />
        <div><strong>Privacy First:</strong> STEPVERSE never shares GPS routes or children&apos;s locations. Only friendly step totals and celebration cheers appear in private circles.</div>
      </div>

      <form onSubmit={handleAdd} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><UserPlus className="h-5 w-5 text-indigo-500" /> Invite Friend or Family</h2>
        <div className="flex flex-wrap gap-2">
          <input type="text" value={friendName} onChange={(e) => setFriendName(e.target.value)} placeholder="Enter name (e.g. Priya)" className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
          <select value={isFamily ? 'family' : 'friend'} onChange={(e) => setIsFamily(e.target.value === 'family')} className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white">
            <option value="family">Family Circle</option><option value="friend">Friend</option>
          </select>
          <button type="submit" className="rounded-2xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white">Add</button>
        </div>
      </form>

      <div className="space-y-3">
        {state.friends.map((f) => (
          <div key={f.id} className="flex items-center justify-between rounded-3xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <AvatarBadge avatarId={f.avatarId} size={46} />
              <div>
                <div className="flex items-center gap-2"><span className="text-sm font-extrabold text-slate-900 dark:text-white">{f.name}</span>{f.isFamily && <span className="rounded-full bg-pink-50 px-2 py-0.5 text-[10px] font-bold text-pink-600 dark:bg-pink-950 dark:text-pink-300">Family</span>}</div>
                <div className="text-xs text-slate-500">{f.todaySteps.toLocaleString()} steps today • Exploring {f.favoriteWorld}</div>
              </div>
            </div>
            <button disabled={f.cheeredToday} onClick={() => cheerFriend(f.id)} className={`inline-flex items-center gap-1 rounded-2xl px-3.5 py-2 text-xs font-bold transition ${f.cheeredToday ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-pink-500 text-white hover:bg-pink-600'}`}>
              <Heart className="h-3.5 w-3.5" /> {f.cheeredToday ? 'Cheered!' : 'Cheer'}
            </button>
          </div>
        ))}
      </div>

      {!state.user.parentManaged && (
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><Trophy className="h-5 w-5 text-amber-500" /> Optional Weekly Leaderboard</h3>
            <button onClick={() => setShowLeaderboard((v) => !v)} className="text-xs font-bold text-indigo-600 dark:text-indigo-300">{showLeaderboard ? 'Hide' : 'Show'}</button>
          </div>
          {showLeaderboard && (
            <div className="mt-3 space-y-2">
              {sortedLeaderboard.map((member, idx) => (
                <div key={member.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-slate-800/70">
                  <span className="font-bold text-slate-800 dark:text-slate-100">#{idx + 1} {member.name}</span>
                  <span className="font-extrabold text-indigo-600 dark:text-indigo-300">{member.weeklySteps.toLocaleString()} steps</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};