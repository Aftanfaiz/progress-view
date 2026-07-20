import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, CheckSquare, Flame, Trash2 } from 'lucide-react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';

export default function HabitsPage() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  
  const today = new Date().toISOString().split('T')[0];

  const fetchHabits = async () => {
    try {
      const { data } = await api.get('/habits');
      setHabits(data);
    } catch (error) {
      toast.error('Failed to load habits');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const onSubmit = async (data) => {
    try {
      await api.post('/habits', data);
      toast.success('Habit created!');
      setIsModalOpen(false);
      reset();
      fetchHabits();
    } catch (error) {
      toast.error('Failed to create habit');
    }
  };

  const checkIn = async (id) => {
    try {
      await api.post(`/habits/${id}/checkin`);
      toast.success('Checked in!');
      fetchHabits();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to check in');
    }
  };

  const deleteHabit = async (id) => {
    if(confirm('Are you sure you want to delete this habit?')) {
      try {
        await api.delete(`/habits/${id}`);
        toast.success('Habit deleted');
        fetchHabits();
      } catch (error) {
        toast.error('Failed to delete habit');
      }
    }
  };

  if (loading) return <div>Loading habits...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Daily Habits</h2>
          <p className="text-slate-500">Build consistency, one day at a time.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-semibold flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          <span>New Habit</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.map((habit, i) => {
          const isDoneToday = habit.completedDates.includes(today);
          return (
            <motion.div
              key={habit._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`p-6 rounded-3xl border transition-colors shadow-sm relative group ${
                isDoneToday 
                  ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-900/50' 
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => deleteHabit(habit._id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg">
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white pr-8">{habit.name}</h3>
                  <span className="text-xs font-semibold text-slate-500">{habit.type}</span>
                </div>
                <div className="flex items-center gap-1 text-orange-500 font-bold bg-orange-50 dark:bg-orange-900/30 px-3 py-1 rounded-full">
                  <Flame size={16} />
                  <span>{habit.streak}</span>
                </div>
              </div>

              <button
                onClick={() => checkIn(habit._id)}
                disabled={isDoneToday}
                className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  isDoneToday
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                <CheckSquare size={20} />
                <span>{isDoneToday ? 'Completed Today' : 'Check In'}</span>
              </button>
            </motion.div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-md w-full shadow-2xl"
          >
            <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Create New Habit</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Habit Name</label>
                <input {...register('name', { required: true })} placeholder="e.g. Drink Water" className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Frequency</label>
                <select {...register('type')} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
              <div className="flex gap-4 mt-8">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">Save Habit</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
