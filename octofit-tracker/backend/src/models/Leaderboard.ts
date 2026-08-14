import { InferSchemaType, Model, Schema, Types, model, models } from 'mongoose';

const leaderboardSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    points: { type: Number, required: true, min: 0 },
    rank: { type: Number, required: true, min: 1 },
    weekStart: { type: Date, required: true },
  },
  { timestamps: true }
);

leaderboardSchema.index({ weekStart: 1, rank: 1 }, { unique: true });

export type LeaderboardDocument = Omit<InferSchemaType<typeof leaderboardSchema>, 'user' | 'team'> & {
  user: Types.ObjectId;
  team: Types.ObjectId;
};

const Leaderboard: Model<LeaderboardDocument> =
  models.Leaderboard || model<LeaderboardDocument>('Leaderboard', leaderboardSchema);

export default Leaderboard;
