import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    role: {
      type: String,
      default: "ChatCraft Creator",
      trim: true,
      maxlength: 80,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      default: 5,
    },
    category: {
      type: String,
      enum: ["Feature Request", "UI/UX", "AI Generation", "General"],
      default: "General",
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    featured: {
      type: Boolean,
      default: true, // Automatically eligible for floating testimonials
    },
  },
  { timestamps: true }
);

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;