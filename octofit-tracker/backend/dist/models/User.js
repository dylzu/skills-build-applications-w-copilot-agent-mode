"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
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
}, { timestamps: true });
const User = mongoose_1.models.User || (0, mongoose_1.model)('User', userSchema);
exports.default = User;
