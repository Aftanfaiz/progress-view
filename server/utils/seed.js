import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import Goal from '../models/Goal.js';
import Habit from '../models/Habit.js';
import Progress from '../models/Progress.js';
import Achievement from '../models/Achievement.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/progress-view');
    console.log('MongoDB Connected for Seeding...');

    // Clear existing data
    await User.deleteMany();
    await Goal.deleteMany();
    await Habit.deleteMany();
    await Progress.deleteMany();
    await Achievement.deleteMany();

    // Create Dummy User
    const createdUser = await User.create({
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'password123', 
    });
    
    // Create Goals
    const goals = [];
    const categories = ['Personal', 'Study', 'Fitness', 'Finance', 'Health', 'Career', 'Reading', 'Custom'];
    const priorities = ['Low', 'Medium', 'High'];
    const statuses = ['Active', 'Completed'];

    for (let i = 1; i <= 30; i++) {
      goals.push({
        userId: createdUser._id,
        title: `Goal ${i}`,
        description: `This is the description for goal ${i}`,
        category: categories[Math.floor(Math.random() * categories.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        progress: Math.floor(Math.random() * 101),
        deadline: new Date(Date.now() + Math.random() * 10000000000),
        status: statuses[Math.floor(Math.random() * statuses.length)],
      });
    }
    await Goal.insertMany(goals);

    // Create Habits
    const habits = [];
    const types = ['Daily', 'Weekly', 'Monthly'];
    for (let i = 1; i <= 50; i++) {
      habits.push({
        userId: createdUser._id,
        name: `Habit ${i}`,
        type: types[Math.floor(Math.random() * types.length)],
        streak: Math.floor(Math.random() * 20),
        longestStreak: Math.floor(Math.random() * 50) + 20,
        completedDates: [],
      });
    }
    await Habit.insertMany(habits);

    // Create Progress for 365 days
    const progressRecords = [];
    let d = new Date();
    d.setDate(d.getDate() - 365);
    for (let i = 0; i < 365; i++) {
      progressRecords.push({
        userId: createdUser._id,
        date: d.toISOString().split('T')[0],
        completedGoals: Math.floor(Math.random() * 3),
        completedHabits: Math.floor(Math.random() * 5),
      });
      d.setDate(d.getDate() + 1);
    }
    await Progress.insertMany(progressRecords);

    // Create Achievements
    const achievementsList = [
      { badge: 'Bronze', title: 'Starter', description: 'Created first goal' },
      { badge: 'Silver', title: 'Consistent', description: '7-Day Streak' },
      { badge: 'Gold', title: 'Dedicated', description: '30-Day Streak' },
      { badge: 'Diamond', title: 'Goal Crusher', description: '10 Goals Completed' },
      { badge: 'Legendary', title: 'Unstoppable', description: '50 Habits Completed' },
      // Duplicate some to make 20
    ];
    
    const achievements = [];
    for(let i=0; i<20; i++) {
      const ach = achievementsList[i % achievementsList.length];
      achievements.push({
        userId: createdUser._id,
        badge: ach.badge,
        title: `${ach.title} ${i}`,
        description: ach.description,
        earnedAt: new Date(Date.now() - Math.random() * 10000000000)
      });
    }
    await Achievement.insertMany(achievements);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
