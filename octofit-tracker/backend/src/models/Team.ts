import { InferSchemaType, Model, Schema, Types, model, models } from 'mongoose';

const teamSchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    city: { type: String, required: true, trim: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User', required: true }],
    captain: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export type TeamDocument = Omit<InferSchemaType<typeof teamSchema>, 'members' | 'captain'> & {
  members: Types.ObjectId[];
  captain: Types.ObjectId;
};

const Team: Model<TeamDocument> = models.Team || model<TeamDocument>('Team', teamSchema);

export default Team;
