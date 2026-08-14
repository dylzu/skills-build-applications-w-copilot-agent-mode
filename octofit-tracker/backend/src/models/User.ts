import { InferSchemaType, Model, Schema, model, models } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    fitnessLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
      default: 'beginner',
    },
    weeklyGoalMinutes: { type: Number, required: true, min: 30, max: 1200 },
    teamName: { type: String, trim: true },
  },
  { timestamps: true }
);

export type UserDocument = InferSchemaType<typeof userSchema>;

const User: Model<UserDocument> = models.User || model<UserDocument>('User', userSchema);

export default User;
