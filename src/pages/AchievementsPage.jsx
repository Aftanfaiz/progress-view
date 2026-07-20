import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Star, Trophy, Crown, Medal } from 'lucide-react';
import api from '../api/axios';

const BADGE_CONFIG = {
  Bronze: { color: 'bg-amber-700/20 text-amber-700 dark:bg-amber-700/30 dark:text-amber-500', icon: <Medal size={32} /> },
  Silver: { color: 'bg-slate-300/40 text-slate-700 dark:bg-slate-300/20 dark:text-slate-300', icon: <Star size={32} /> },
  Gold: { color: 'bg-yellow-400/20 text-yellow-600 dark:bg-yellow-400/30 dark:text-yellow-400', icon: <Award size={32} /> },
  Diamond: { color: 'bg-cyan-400/20 text-cyan-600 dark:bg-cyan-400/30 dark:text-cyan-400', icon: <Trophy size={32} /> },
  Legendary: { color: 'bg-fuchsia-500/20 text-fuchsia-600 dark:bg-fuchsia-500/30 dark:text-fuchsia-400', icon: <Crown size={32} /> },
};

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const { data } = await api.get('/achievements');
        setAchievements(data);
      } catch (error) {
        console.error('Failed to fetch achievements');
      } finally {
        setLoading(false);
      }
    };
    fetchAchievements();
  }, []);

  if (loading) return <div>Loading achievements...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Achievements</h2>
        <p className="text-slate-500">Milestones unlocked on your journey.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {achievements.map((ach, i) => {
          const config = BADGE_CONFIG[ach.badge] || BADGE_CONFIG.Bronze;
          
          return (
            <motion.div
              key={ach._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center group hover:border-blue-500/50 transition-colors"
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${config.color}`}>
                {config.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">{ach.title}</h3>
              <p className="text-xs text-slate-500 mb-4">{ach.description}</p>
              
              <div className="mt-auto">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${config.color}`}>
                  {ach.badge}
                </span>
              </div>
              <div className="text-[10px] text-slate-400 mt-3">
                Earned: {new Date(ach.earnedAt).toLocaleDateString()}
              </div>
            </motion.div>
          );
        })}
        {achievements.length === 0 && (
          <div className="col-span-full py-20 text-center text-slate-500">
            No achievements yet. Keep tracking your goals and habits!
          </div>
        )}
      </div>
    </div>
  );
}
