import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: String, // Format YYYY-MM-DD
    required: true,
  },
  completedGoals: {
    type: Number,
    default: 0,
  },
  completedHabits: {
    type: Number,
    default: 0,
  }
});

// Ensure one progress record per user per day
progressSchema.index({ userId: 1, date: 1 }, { unique: true });

const Progress = mongoose.model('Progress', progressSchema);
export default Progress;
