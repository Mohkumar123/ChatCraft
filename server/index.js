// import express from "express"
// import dotenv from "dotenv"
// import connectDb from "./config/db.js";
// dotenv.config()
// import authRouter from "./routes/auth.routes.js"
// import cookieParser from "cookie-parser"
// import cors from "cors"
// import userRouter from "./routes/user.routes.js"
// import websiteRouter from "./routes/website.routes.js"
// // import billingRouter from "./routes/billing.routes.js"
// import { stripeWebhook } from "./controllers/stripeWebhook.controller.js"
// import feedbackRouter from "./routes/feedback.route.js";


// const app = express();

// // app.post("/api/stripe/webhook",express.raw({type:"application/json"}),stripeWebhook)
// const port = process.env.PORT || 5000


// app.use(cookieParser())
// app.use(cors({
//     origin:[
//         "http://localhost:5173",
//         "https://chatcraft-1-dcxq.onrender.com"
//     ],
//     credentials:true
// }))

// app.use(express.json())
// app.use("/api/auth",authRouter)
// app.use("/api/user",userRouter)
// app.use("/api/website",websiteRouter)
// app.use("/api/feedback", feedbackRouter);
// // app.use("/api/billing",billingRouter)


// app.listen(port,()=>{
//     console.log("server started")
//     connectDb()
// });


import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
dotenv.config()
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import websiteRouter from "./routes/website.routes.js"
import feedbackRouter from "./routes/feedback.route.js";

const app = express();
const port = process.env.PORT || 5000

app.set("trust proxy", 1); // Required on Render for secure cookies behind reverse proxy

const allowedOrigins = [
    "http://localhost:5173",
    "https://chatcraft-1-dcxq.onrender.com",
    process.env.CLIENT_URL,
].filter(Boolean);

app.use(cookieParser())
app.use(cors({
    origin: allowedOrigins,
    credentials: true
}))

app.use(express.json())
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/website", websiteRouter)
app.use("/api/feedback", feedbackRouter)

app.listen(port, () => {
    console.log("server started")
    connectDb()
});