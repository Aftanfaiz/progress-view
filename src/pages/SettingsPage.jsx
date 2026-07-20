import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Bell, Globe, Download, Trash2, Shield } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);

  const handleExport = () => {
    toast.success('Data export started. You will receive an email shortly.');
  };

  const handleDelete = () => {
    if(confirm('Are you absolutely sure? This action cannot be undone.')) {
      toast.success('Account deletion requested.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h2>
        <p className="text-slate-500">Manage your app preferences.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-700 dark:text-slate-300">
              {theme === 'dark' ? <Moon size={24} /> : <Sun size={24} />}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Appearance</h3>
              <p className="text-sm text-slate-500">Toggle light or dark mode.</p>
            </div>
          </div>
          <button 
            onClick={toggleTheme}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-700 dark:text-slate-300">
              <Bell size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Notifications</h3>
              <p className="text-sm text-slate-500">Manage email and push alerts.</p>
            </div>
          </div>
          <button 
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${notifications ? 'left-[26px]' : 'left-0.5'}`} />
          </button>
        </div>

        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-700 dark:text-slate-300">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Language</h3>
              <p className="text-sm text-slate-500">Select your preferred language.</p>
            </div>
          </div>
          <select className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-semibold outline-none border-r-8 border-transparent">
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>

        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-700 dark:text-slate-300">
              <Download size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Export Data</h3>
              <p className="text-sm text-slate-500">Download all your goals and habits.</p>
            </div>
          </div>
          <button onClick={handleExport} className="px-4 py-2 text-blue-600 font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors">
            Export JSON
          </button>
        </div>
        
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-xl text-slate-700 dark:text-slate-300">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Privacy</h3>
              <p className="text-sm text-slate-500">Manage data sharing and visibility.</p>
            </div>
          </div>
          <button className="px-4 py-2 text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors">
            Manage
          </button>
        </div>

        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-500">
              <Trash2 size={24} />
            </div>
            <div>
              <h3 className="font-bold text-red-500">Delete Account</h3>
              <p className="text-sm text-slate-500">Permanently delete your data.</p>
            </div>
          </div>
          <button onClick={handleDelete} className="px-4 py-2 bg-red-50 text-red-600 font-semibold hover:bg-red-100 dark:bg-red-900/30 dark:hover:bg-red-900/50 rounded-xl transition-colors">
            Delete
          </button>
        </div>

      </motion.div>
    </div>
  );
}
