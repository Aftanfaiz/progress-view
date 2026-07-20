import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import api from '../api/axios';

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get('/analytics');
        setData(response.data);
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <div>Loading analytics...</div>;

  const { progressChart, categoryDistribution, summary } = data || {};

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics Dashboard</h2>
        <p className="text-slate-500">Deep dive into your performance.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Daily Progress Trend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm"
        >
          <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Daily Productivity (Last 30 Days)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="date" tickFormatter={(v) => v.split('-').slice(1).join('/')} tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '12px' }} />
                <Legend />
                <Line type="monotone" name="Goals Completed" dataKey="completedGoals" stroke="#2563EB" strokeWidth={3} dot={false} />
                <Line type="monotone" name="Habits Checked" dataKey="completedHabits" stroke="#22C55E" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Radar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm"
        >
          <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Category Focus</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={categoryDistribution}>
                <PolarGrid stroke="#334155" opacity={0.2} />
                <PolarAngleAxis dataKey="_id" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 'auto']} tick={false} axisLine={false} />
                <Radar name="Goals" dataKey="count" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.6} />
                <Tooltip contentStyle={{ borderRadius: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Completion Bar Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm lg:col-span-2"
        >
          <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Activity Overview</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Goals', Total: summary?.totalGoals, Completed: summary?.completedGoals },
                { name: 'Habit Checks', Total: summary?.totalHabitCheckins, Completed: summary?.totalHabitCheckins } // Simplified for mock
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '12px' }} cursor={{fill: 'transparent'}} />
                <Legend />
                <Bar dataKey="Total" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Completed" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}
