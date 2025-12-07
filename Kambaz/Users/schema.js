import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    _id: String,  // "u1"
    username: { type: String, required: true, unique: true }, // "harry_potter"
    password: { type: String, required: true }, // "harry123"
    firstName: String, // "Harry"
    lastName: String,  // "Potter"
    email: String, // "harry@hogwarts.com"
    dob: Date, // "1980-07-31"
    role: {
      type: String,
      enum: ["STUDENT", "FACULTY", "ADMIN", "USER"],
      default: "USER",
    }, // "STUDENT"
    loginId: String, // "001234561H"
    section: String, // "S101"
    lastActivity: Date, // "2020-10-01"
    totalActivity: String, // "10:21:32"
  },
  { collection: "users" }
);

export default userSchema;
