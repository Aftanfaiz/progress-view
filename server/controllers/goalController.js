import Goal from '../models/Goal.js';
import Progress from '../models/Progress.js';

export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createGoal = async (req, res) => {
  try {
    const { title, description, category, priority, deadline, color, icon } = req.body;

    const goal = new Goal({
      userId: req.user._id,
      title,
      description,
      category,
      priority,
      deadline,
      color,
      icon,
    });

    const savedGoal = await goal.save();
    res.status(201).json(savedGoal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateGoal = async (req, res) => {
  try {
    const { title, description, category, priority, progress, deadline, status, color, icon } = req.body;

    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    if (goal.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    goal.title = title || goal.title;
    goal.description = description !== undefined ? description : goal.description;
    goal.category = category || goal.category;
    goal.priority = priority || goal.priority;
    goal.progress = progress !== undefined ? progress : goal.progress;
    goal.deadline = deadline || goal.deadline;
    goal.status = status || goal.status;
    goal.color = color || goal.color;
    goal.icon = icon || goal.icon;

    // Check if goal was just completed
    if (status === 'Completed' && goal.status !== 'Completed') {
      const today = new Date().toISOString().split('T')[0];
      await Progress.findOneAndUpdate(
        { userId: req.user._id, date: today },
        { $inc: { completedGoals: 1 } },
        { upsert: true, new: true }
      );
    }

    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    if (goal.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await goal.deleteOne();
    res.json({ message: 'Goal removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
