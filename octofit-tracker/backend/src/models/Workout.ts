import { InferSchemaType, Model, Schema, Types, model, models } from 'mongoose';

const workoutSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    focusArea: {
      type: String,
      enum: ['cardio', 'strength', 'mobility', 'recovery', 'hybrid'],
      required: true,
    },
    durationMinutes: { type: Number, required: true, min: 10, max: 180 },
    exercises: [{ type: String, required: true, trim: true }],
    scheduledFor: { type: Date, required: true },
  },
  { timestamps: true }
);

export type WorkoutDocument = Omit<InferSchemaType<typeof workoutSchema>, 'user'> & {
  user: Types.ObjectId;
};

const Workout: Model<WorkoutDocument> = models.Workout || model<WorkoutDocument>('Workout', workoutSchema);

export default Workout;
