import Feedback from "../models/feedback.model.js";

export const submitFeedback = async (req, res) => {
  try {
    const { name, role, rating, category, message } = req.body;

    if (!name?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "Name and feedback message are required." });
    }

    const feedback = await Feedback.create({
      user: req.user?._id || null,
      name: name.trim(),
      role: role?.trim() || "ChatCraft Creator",
      rating: Number(rating) || 5,
      category: category || "General",
      message: message.trim(),
    });

    return res.status(201).json({
      message: "Thank you! Your feedback has been saved.",
      feedback,
    });
  } catch (error) {
    return res.status(500).json({ message: `Submit feedback error: ${error.message}` });
  }
};

export const getPublicTestimonials = async (req, res) => {
  try {
    const testimonials = await Feedback.find({ featured: true, rating: { $gte: 4 } })
      .sort({ createdAt: -1 })
      .limit(12);

    return res.status(200).json(testimonials);
  } catch (error) {
    return res.status(500).json({ message: `Fetch testimonials error: ${error.message}` });
  }
};