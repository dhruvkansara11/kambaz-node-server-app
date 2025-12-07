import mongoose from "mongoose";
import moduleSchema from "../Modules/schema.js";

const courseSchema = new mongoose.Schema(
  {
    _id: String,
    number: String,
    name: String,
    description: String,
    term: String,
    instructor: String,
    department: String,
    credits: Number,
    img: String,
    modules: [moduleSchema],
  },
  { collection: "courses" }
);

export default courseSchema;
