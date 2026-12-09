// server/routes/feedback.route.js
import express from "express";
import { submitFeedback, getPublicTestimonials } from "../controllers/feedback.controller.js";

const feedbackRouter = express.Router();

feedbackRouter.post("/", submitFeedback);
feedbackRouter.get("/", getPublicTestimonials);

export default feedbackRouter;