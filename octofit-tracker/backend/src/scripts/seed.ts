import mongoose from 'mongoose';
import Activity from '../models/Activity';
import Leaderboard from '../models/Leaderboard';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const connectionString = 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
      Team.deleteMany({}),
      User.deleteMany({}),
    ]);

    const users = await User.insertMany([
      {
        name: 'Mia Chen',
        email: 'mia.chen@octofit.dev',
        fitnessLevel: 'advanced',
        weeklyGoalMinutes: 420,
        teamName: 'Summit Striders',
      },
      {
        name: 'Jordan Alvarez',
        email: 'jordan.alvarez@octofit.dev',
        fitnessLevel: 'intermediate',
        weeklyGoalMinutes: 300,
        teamName: 'Summit Striders',
      },
      {
        name: 'Priya Nair',
        email: 'priya.nair@octofit.dev',
        fitnessLevel: 'intermediate',
        weeklyGoalMinutes: 270,
        teamName: 'Pulse Forge',
      },
      {
        name: 'Ethan Brooks',
        email: 'ethan.brooks@octofit.dev',
        fitnessLevel: 'beginner',
        weeklyGoalMinutes: 180,
        teamName: 'Pulse Forge',
      },
    ]);

    const summitTeam = await Team.create({
      name: 'Summit Striders',
      city: 'Seattle',
      members: [users[0]._id, users[1]._id],
      captain: users[0]._id,
    });

    const pulseTeam = await Team.create({
      name: 'Pulse Forge',
      city: 'Austin',
      members: [users[2]._id, users[3]._id],
      captain: users[2]._id,
    });

    const now = new Date();

    await Activity.insertMany([
      {
        user: users[0]._id,
        team: summitTeam._id,
        activityType: 'run',
        durationMinutes: 52,
        caloriesBurned: 620,
        performedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
      },
      {
        user: users[1]._id,
        team: summitTeam._id,
        activityType: 'strength',
        durationMinutes: 45,
        caloriesBurned: 410,
        performedAt: new Date(now.getTime() - 26 * 60 * 60 * 1000),
      },
      {
        user: users[2]._id,
        team: pulseTeam._id,
        activityType: 'ride',
        durationMinutes: 60,
        caloriesBurned: 710,
        performedAt: new Date(now.getTime() - 4 * 60 * 60 * 1000),
      },
      {
        user: users[3]._id,
        team: pulseTeam._id,
        activityType: 'yoga',
        durationMinutes: 35,
        caloriesBurned: 180,
        performedAt: new Date(now.getTime() - 30 * 60 * 60 * 1000),
      },
    ]);

    const weekStart = new Date(now);
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));

    await Leaderboard.insertMany([
      {
        user: users[2]._id,
        team: pulseTeam._id,
        points: 980,
        rank: 1,
        weekStart,
      },
      {
        user: users[0]._id,
        team: summitTeam._id,
        points: 920,
        rank: 2,
        weekStart,
      },
      {
        user: users[1]._id,
        team: summitTeam._id,
        points: 870,
        rank: 3,
        weekStart,
      },
      {
        user: users[3]._id,
        team: pulseTeam._id,
        points: 640,
        rank: 4,
        weekStart,
      },
    ]);

    await Workout.insertMany([
      {
        user: users[0]._id,
        title: 'Threshold Tempo Session',
        focusArea: 'cardio',
        durationMinutes: 55,
        exercises: ['10 min warm-up jog', '3 x 8 min tempo intervals', '8 min cool-down'],
        scheduledFor: new Date(now.getTime() + 24 * 60 * 60 * 1000),
      },
      {
        user: users[1]._id,
        title: 'Upper Body Strength Circuit',
        focusArea: 'strength',
        durationMinutes: 48,
        exercises: ['Pull-ups', 'Dumbbell bench press', 'Rows', 'Plank finisher'],
        scheduledFor: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
      },
      {
        user: users[2]._id,
        title: 'Long Endurance Ride',
        focusArea: 'hybrid',
        durationMinutes: 90,
        exercises: ['Steady-state cycling', '5 x 2 min hill pushes', 'Mobility cooldown'],
        scheduledFor: new Date(now.getTime() + 24 * 60 * 60 * 1000),
      },
      {
        user: users[3]._id,
        title: 'Mobility Reset Flow',
        focusArea: 'mobility',
        durationMinutes: 30,
        exercises: ['Hip openers', 'Thoracic rotations', 'Hamstring stretch sequence'],
        scheduledFor: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
      },
    ]);

    const [userCount, teamCount, activityCount, leaderboardCount, workoutCount] = await Promise.all([
      User.countDocuments(),
      Team.countDocuments(),
      Activity.countDocuments(),
      Leaderboard.countDocuments(),
      Workout.countDocuments(),
    ]);

    console.log('Seed counts:', {
      users: userCount,
      teams: teamCount,
      activities: activityCount,
      leaderboard: leaderboardCount,
      workouts: workoutCount,
    });

    console.log('Database seeding complete');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedDatabase();
