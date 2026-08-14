import { InferSchemaType, Model, Schema, Types, model, models } from 'mongoose';

const activitySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    activityType: {
      type: String,
      enum: ['run', 'ride', 'strength', 'yoga', 'swim', 'hike'],
      required: true,
    },
    durationMinutes: { type: Number, required: true, min: 5, max: 600 },
    caloriesBurned: { type: Number, required: true, min: 20, max: 5000 },
    performedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

export type ActivityDocument = Omit<InferSchemaType<typeof activitySchema>, 'user' | 'team'> & {
  user: Types.ObjectId;
  team: Types.ObjectId;
};

const Activity: Model<ActivityDocument> =
  models.Activity || model<ActivityDocument>('Activity', activitySchema);

export default Activity;
