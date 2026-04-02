const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
  name: String,
  ageGroup: { type: String, enum: ["infantil", "adulto"] },
});

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  profiles: [ProfileSchema],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", UserSchema);
