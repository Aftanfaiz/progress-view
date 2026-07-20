import Goal from '../models/Goal.js';
import Habit from '../models/Habit.js';
import Progress from '../models/Progress.js';

export const getAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;

    // Goals Data
    const totalGoals = await Goal.countDocuments({ userId });
    const completedGoals = await Goal.countDocuments({ userId, status: 'Completed' });
    const activeGoals = await Goal.countDocuments({ userId, status: 'Active' });

    // Habits Data
    const totalHabits = await Habit.countDocuments({ userId });
    const habits = await Habit.find({ userId });
    const totalHabitCheckins = habits.reduce((acc, habit) => acc + habit.completedDates.length, 0);

    // Progress Data (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const progressData = await Progress.find({
      userId,
      date: { $gte: thirtyDaysAgo.toISOString().split('T')[0] }
    }).sort({ date: 1 });

    // Category Distribution
    const categoryDistribution = await Goal.aggregate([
      { $match: { userId } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    res.json({
      summary: {
        totalGoals,
        completedGoals,
        activeGoals,
        totalHabits,
        totalHabitCheckins,
        completionRate: totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0
      },
      progressChart: progressData,
      categoryDistribution,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
