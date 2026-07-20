import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  badge: {
    type: String,
    required: true,
    enum: ['Bronze', 'Silver', 'Gold', 'Diamond', 'Legendary'],
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  earnedAt: {
    type: Date,
    default: Date.now,
  }
});

const Achievement = mongoose.model('Achievement', achievementSchema);
export default Achievement;
