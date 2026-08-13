import express from "express"
import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.routes.js"
import dotenv from "dotenv"
import { connectDB } from "./lib/db.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import { app,server } from "./lib/socket.js";

dotenv.config()

const PORT = Number(process.env.PORT) || 5001;

app.use(express.json({limit: '10mb'}))
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));
app.use("/api/auth",authRoutes)
app.use("/api/message",messageRoutes)

server.listen(PORT, ()=>{
    console.log(`app is listening on port ${PORT}`)
    connectDB()
})