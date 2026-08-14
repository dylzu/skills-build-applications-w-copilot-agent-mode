"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const activitySchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Team', required: true },
    activityType: {
        type: String,
        enum: ['run', 'ride', 'strength', 'yoga', 'swim', 'hike'],
        required: true,
    },
    durationMinutes: { type: Number, required: true, min: 5, max: 600 },
    caloriesBurned: { type: Number, required: true, min: 20, max: 5000 },
    performedAt: { type: Date, required: true },
}, { timestamps: true });
const Activity = mongoose_1.models.Activity || (0, mongoose_1.model)('Activity', activitySchema);
exports.default = Activity;
