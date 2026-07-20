import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly'],
    default: 'Daily',
  },
  streak: {
    type: Number,
    default: 0,
  },
  longestStreak: {
    type: Number,
    default: 0,
  },
  completedDates: [{
    type: String, // Format: YYYY-MM-DD
  }],
}, { timestamps: true });

const Habit = mongoose.model('Habit', habitSchema);
export default Habit;
