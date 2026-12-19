
import 'dotenv/config';
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import chatRoute from "./routes/chat.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", chatRoute);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("Connected with database");

        app.listen(8080, () => {
            console.log("Port is running on 8080");
        });

    } catch (err) {
        console.log("Error: Database not connected", err);
    }
};

connectDB();
