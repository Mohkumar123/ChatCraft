import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
dotenv.config()
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import websiteRouter from "./routes/website.routes.js"
// import billingRouter from "./routes/billing.routes.js"
import { stripeWebhook } from "./controllers/stripeWebhook.controller.js"


const app = express();

// app.post("/api/stripe/webhook",express.raw({type:"application/json"}),stripeWebhook)
const port = process.env.PORT || 5000


app.use(cookieParser())
app.use(cors({
    origin:"https://chatcraft-1-dcxq.onrender.com",
    credentials:true
}))

app.use(express.json())
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/website",websiteRouter)
// app.use("/api/billing",billingRouter)


app.listen(port,()=>{
    console.log("server started")
    connectDb()
});
