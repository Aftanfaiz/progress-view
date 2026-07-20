import Habit from '../models/Habit.js';
import Progress from '../models/Progress.js';

export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createHabit = async (req, res) => {
  try {
    const { name, type } = req.body;

    const habit = new Habit({
      userId: req.user._id,
      name,
      type,
    });

    const savedHabit = await habit.save();
    res.status(201).json(savedHabit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateHabit = async (req, res) => {
  try {
    const { name, type } = req.body;
    const habit = await Habit.findById(req.params.id);

    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    if (habit.userId.toString() !== req.user._id.toString()) return res.status(401).json({ message: 'Not authorized' });

    habit.name = name || habit.name;
    habit.type = type || habit.type;

    const updatedHabit = await habit.save();
    res.json(updatedHabit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    if (habit.userId.toString() !== req.user._id.toString()) return res.status(401).json({ message: 'Not authorized' });

    await habit.deleteOne();
    res.json({ message: 'Habit removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const checkInHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    
    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    if (habit.userId.toString() !== req.user._id.toString()) return res.status(401).json({ message: 'Not authorized' });

    const today = new Date().toISOString().split('T')[0];
    
    if (habit.completedDates.includes(today)) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    habit.completedDates.push(today);
    
    // Simple streak logic (could be improved for exact consecutive days)
    habit.streak += 1;
    if (habit.streak > habit.longestStreak) {
      habit.longestStreak = habit.streak;
    }

    await habit.save();

    // Update Progress
    await Progress.findOneAndUpdate(
      { userId: req.user._id, date: today },
      { $inc: { completedHabits: 1 } },
      { upsert: true, new: true }
    );

    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
